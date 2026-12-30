package com.stronguer97.sietevidas;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

/**
 * Dos móviles en la misma wifi, sin servidor. Cada uno avisa de que está con un mensaje corto a toda la red
 * y, cuando se eligen, hablan entre ellos por una conexión directa, línea a línea. No sabe nada de Android.
 */
final class Red {

    interface Oyente {
        void vecino(String ip, int puerto, String datos);
        void conectado(boolean llame);
        void llega(String linea);
        void cortado();
    }

    /** Une un enchufe a la wifi, para que no se vaya por los datos del móvil. */
    interface Wifi {
        void une(DatagramSocket s) throws IOException;
        void une(Socket s) throws IOException;
    }

    static final int PUERTO = 47197;
    private static final String MARCA = "SIETEVIDAS1|";
    private static final int TOPE_AVISO = 1200;
    private static final int TOPE_LINEA = 64 * 1024;
    private static final int CADA = 1200;
    /** Si no llega nada en este tiempo, se da por cortado. */
    static final int SILENCIO = 9000;

    private final Oyente oyente;
    private final Wifi wifi;
    /** A quien se ha oído hace poco se le contesta en directo, por si a él no le llegan los mensajes a todos. */
    private final Map<InetAddress, Long> oidos = new ConcurrentHashMap<>();
    private volatile boolean abierta;
    private volatile String datos = "";
    private DatagramSocket oido;
    private DatagramSocket voz;
    private ServerSocket puerta;
    private Conexion actual;

    Red(Oyente oyente, Wifi wifi) {
        this.oyente = oyente;
        this.wifi = wifi;
    }

    synchronized void abre(String datos) throws IOException {
        this.datos = datos;
        if (abierta) return;
        try {
            puerta = new ServerSocket();
            puerta.setReuseAddress(true);
            puerta.bind(new InetSocketAddress(0), 2);
            oido = new DatagramSocket(null);
            oido.setReuseAddress(true);
            oido.bind(new InetSocketAddress(PUERTO));
            voz = new DatagramSocket();
            voz.setBroadcast(true);
            try {
                wifi.une(voz);
            } catch (IOException e) {
                // Sin wifi propia (por ejemplo, si este móvil la comparte): se usa la red que haya
            }
        } catch (IOException e) {
            cierraTodo();
            throw e;
        }
        abierta = true;
        final DatagramSocket o = oido;
        final DatagramSocket v = voz;
        final ServerSocket p = puerta;
        hilo("sv-oye", () -> oye(o));
        hilo("sv-avisa", () -> avisa(v, p.getLocalPort()));
        hilo("sv-puerta", () -> atiende(p));
    }

    void cierra() {
        Conexion c;
        synchronized (this) {
            abierta = false;
            c = actual;
            actual = null;
            cierraTodo();
        }
        if (c != null) c.corta(false);
    }

    private void cierraTodo() {
        if (oido != null) oido.close();
        if (voz != null) voz.close();
        if (puerta != null) {
            try {
                puerta.close();
            } catch (IOException e) {
                // Ya estaba cerrada
            }
        }
        oido = null;
        voz = null;
        puerta = null;
    }

    void llama(String ip, int puerto) throws IOException {
        InetAddress a = InetAddress.getByName(ip);
        if (!deCasa(a)) throw new IOException("Fuera de la red");
        Socket s = new Socket();
        try {
            try {
                wifi.une(s);
            } catch (IOException e) {
                // Igual que arriba
            }
            s.connect(new InetSocketAddress(a, puerto), 5000);
            if (!toma(s, true)) throw new IOException("Ocupado");
        } catch (IOException e) {
            s.close();
            throw e;
        }
    }

    void di(String linea) {
        Conexion c;
        synchronized (this) {
            c = actual;
        }
        if (c != null) c.di(linea);
    }

    void cuelga() {
        Conexion c;
        synchronized (this) {
            c = actual;
            actual = null;
        }
        if (c != null) c.corta(true);
    }

    /** Solo se habla con aparatos de la misma red que este móvil. */
    private static boolean deCasa(InetAddress a) {
        if (a.isSiteLocalAddress() || a.isLinkLocalAddress() || a.isLoopbackAddress()) return true;
        byte[] x = a.getAddress();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                for (InterfaceAddress i : n.getInterfaceAddresses()) {
                    int bits = i.getNetworkPrefixLength();
                    if (bits >= 16 && misma(x, i.getAddress().getAddress(), bits)) return true;
                }
            }
        } catch (IOException e) {
            // Sin red
        }
        return false;
    }

    private static boolean misma(byte[] a, byte[] b, int bits) {
        if (a.length != b.length || bits > a.length * 8) return false;
        for (int i = 0; i < bits; i++) if (((a[i / 8] ^ b[i / 8]) >> (7 - (i % 8)) & 1) != 0) return false;
        return true;
    }

    private static void hilo(String nombre, Runnable r) {
        Thread t = new Thread(r, nombre);
        t.setDaemon(true);
        t.start();
    }

    private void oye(DatagramSocket s) {
        byte[] b = new byte[TOPE_AVISO + 64];
        while (abierta && !s.isClosed()) {
            try {
                DatagramPacket p = new DatagramPacket(b, b.length);
                s.receive(p);
                if (p.getLength() > TOPE_AVISO || !deCasa(p.getAddress())) continue;
                String t = new String(p.getData(), 0, p.getLength(), StandardCharsets.UTF_8);
                if (!t.startsWith(MARCA)) continue;
                int i = t.indexOf('|', MARCA.length());
                if (i < 0) continue;
                int puerto = Integer.parseInt(t.substring(MARCA.length(), i));
                if (puerto < 1 || puerto > 65535) continue;
                if (oidos.size() < 32) oidos.put(p.getAddress(), System.nanoTime());
                oyente.vecino(p.getAddress().getHostAddress(), puerto, t.substring(i + 1));
            } catch (NumberFormatException e) {
                // Un mensaje que no es nuestro
            } catch (IOException e) {
                if (s.isClosed()) return;
                duerme(300);
            }
        }
    }

    private void avisa(DatagramSocket s, int puerto) {
        while (abierta && !s.isClosed()) {
            byte[] b = (MARCA + puerto + "|" + datos).getBytes(StandardCharsets.UTF_8);
            if (b.length <= TOPE_AVISO) {
                oidos.values().removeIf(t -> System.nanoTime() - t > 10_000_000_000L);
                Set<InetAddress> l = todos();
                l.addAll(oidos.keySet());
                for (InetAddress a : l) {
                    try {
                        s.send(new DatagramPacket(b, b.length, a, PUERTO));
                    } catch (IOException e) {
                        // Esa red no deja: se prueba con las demás
                    }
                }
            }
            duerme(CADA);
        }
    }

    /** Las direcciones que llegan a todos los aparatos de cada red a la que está unido el móvil. */
    private static Set<InetAddress> todos() {
        Set<InetAddress> l = new LinkedHashSet<>();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!n.isUp() || n.isLoopback()) continue;
                for (InterfaceAddress a : n.getInterfaceAddresses()) if (a.getBroadcast() != null) l.add(a.getBroadcast());
            }
            l.add(InetAddress.getByName("255.255.255.255"));
        } catch (IOException e) {
            // Sin red
        }
        return l;
    }

    private void atiende(ServerSocket p) {
        while (abierta && !p.isClosed()) {
            try {
                Socket s = p.accept();
                if (!deCasa(s.getInetAddress()) || !toma(s, false)) s.close();
            } catch (IOException e) {
                if (p.isClosed()) return;
                duerme(300);
            }
        }
    }

    private boolean toma(Socket s, boolean llame) throws IOException {
        s.setTcpNoDelay(true);
        s.setSoTimeout(SILENCIO);
        Conexion c;
        synchronized (this) {
            if (!abierta || actual != null) return false;
            c = new Conexion(s);
            actual = c;
        }
        oyente.conectado(llame);
        hilo("sv-lee", c::lee);
        return true;
    }

    private static void duerme(int ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    private final class Conexion {

        private final Socket s;
        private final ExecutorService cola = new ThreadPoolExecutor(1, 1, 0, TimeUnit.SECONDS, new LinkedBlockingQueue<>(300), r -> {
            Thread t = new Thread(r, "sv-escribe");
            t.setDaemon(true);
            return t;
        });
        private boolean muerta;

        Conexion(Socket s) {
            this.s = s;
        }

        void di(String linea) {
            byte[] b = (linea.replace('\n', ' ') + "\n").getBytes(StandardCharsets.UTF_8);
            try {
                cola.execute(() -> {
                    try {
                        OutputStream o = s.getOutputStream();
                        o.write(b);
                        o.flush();
                    } catch (IOException e) {
                        corta(true);
                    }
                });
            } catch (RejectedExecutionException e) {
                // La otra punta no traga: el silencio acabará cortando
            }
        }

        void lee() {
            try {
                InputStream in = new BufferedInputStream(s.getInputStream());
                ByteArrayOutputStream l = new ByteArrayOutputStream();
                int c;
                while ((c = in.read()) != -1) {
                    if (c != '\n') {
                        if (l.size() >= TOPE_LINEA) throw new IOException("Línea demasiado larga");
                        l.write(c);
                        continue;
                    }
                    String t = new String(l.toByteArray(), StandardCharsets.UTF_8);
                    l.reset();
                    if (!t.isEmpty()) oyente.llega(t);
                }
            } catch (IOException e) {
                // Se ha cortado: se avisa abajo
            }
            corta(true);
        }

        void corta(boolean avisa) {
            synchronized (this) {
                if (muerta) return;
                muerta = true;
            }
            synchronized (Red.this) {
                if (actual == this) actual = null;
            }
            // Lo que quedara por decir, como la despedida, sale antes de colgar
            cola.shutdown();
            hilo("sv-cuelga", () -> {
                try {
                    if (!cola.awaitTermination(600, TimeUnit.MILLISECONDS)) cola.shutdownNow();
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
                try {
                    s.close();
                } catch (IOException e) {
                    // Ya estaba cerrado
                }
                if (avisa) oyente.cortado();
            });
        }
    }
}
