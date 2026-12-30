package com.stronguer97.sietevidas;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.wifi.WifiManager;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.IOException;
import java.net.DatagramSocket;
import java.net.Socket;

/** Visitas entre dos móviles de la misma wifi. Lo de la red está en Red; aquí, lo que pide Android. */
@CapacitorPlugin(name = "Vecinos", permissions = @Permission(alias = "red", strings = { "android.permission.ACCESS_LOCAL_NETWORK" }))
public class VecinosPlugin extends Plugin implements Red.Oyente, Red.Wifi {

    /** Desde Android 17 hay que pedir permiso para hablar con otros aparatos de la casa. */
    private static final int CON_PERMISO = 37;

    private Red red;
    private WifiManager.MulticastLock oreja;

    @Override
    public void load() {
        red = new Red(this, this);
    }

    @PluginMethod
    public void abre(PluginCall call) {
        if (Build.VERSION.SDK_INT >= CON_PERMISO && getPermissionState("red") != PermissionState.GRANTED) {
            requestPermissionForAlias("red", call, "respondido");
            return;
        }
        empieza(call);
    }

    @PermissionCallback
    private void respondido(PluginCall call) {
        if (call == null) return;
        if (getPermissionState("red") == PermissionState.GRANTED) empieza(call);
        else call.reject("Sin permiso", "PERMISO");
    }

    private void empieza(PluginCall call) {
        String datos = call.getString("datos", "");
        new Thread(() -> {
            try {
                if (oreja == null) {
                    WifiManager w = (WifiManager) getContext().getApplicationContext().getSystemService(Context.WIFI_SERVICE);
                    oreja = w.createMulticastLock("sietevidas");
                    oreja.setReferenceCounted(false);
                }
                oreja.acquire();
                red.abre(datos);
                JSObject r = new JSObject();
                r.put("wifi", wifi() != null);
                call.resolve(r);
            } catch (Exception e) {
                suelta();
                call.reject("No se ha podido buscar", "RED", e);
            }
        }).start();
    }

    @PluginMethod
    public void cierra(PluginCall call) {
        new Thread(() -> {
            red.cierra();
            suelta();
            call.resolve();
        }).start();
    }

    @PluginMethod
    public void llama(PluginCall call) {
        String ip = call.getString("ip", "");
        int puerto = call.getInt("puerto", 0);
        if (ip == null || !ip.matches("[0-9.]{7,15}") || puerto < 1 || puerto > 65535) {
            call.reject("Dirección no válida");
            return;
        }
        new Thread(() -> {
            try {
                red.llama(ip, puerto);
                call.resolve();
            } catch (Exception e) {
                call.reject("No contesta", "RED", e);
            }
        }).start();
    }

    @PluginMethod
    public void di(PluginCall call) {
        red.di(call.getString("linea", ""));
        call.resolve();
    }

    @PluginMethod
    public void cuelga(PluginCall call) {
        red.cuelga();
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        red.cierra();
        suelta();
    }

    private void suelta() {
        if (oreja != null && oreja.isHeld()) oreja.release();
    }

    /* ---------- Lo que cuenta la red ---------- */

    @Override
    public void vecino(String ip, int puerto, String datos) {
        JSObject o = new JSObject();
        o.put("ip", ip);
        o.put("puerto", puerto);
        o.put("datos", datos);
        notifyListeners("vecino", o);
    }

    @Override
    public void conectado(boolean llame) {
        JSObject o = new JSObject();
        o.put("llame", llame);
        notifyListeners("conectado", o);
    }

    @Override
    public void llega(String linea) {
        JSObject o = new JSObject();
        o.put("linea", linea);
        notifyListeners("llega", o);
    }

    @Override
    public void cortado() {
        notifyListeners("cortado", new JSObject());
    }

    /* ---------- La wifi, aunque no tenga internet y el móvil prefiera los datos ---------- */

    @SuppressWarnings("deprecation")
    private Network wifi() {
        ConnectivityManager c = (ConnectivityManager) getContext().getSystemService(Context.CONNECTIVITY_SERVICE);
        for (Network n : c.getAllNetworks()) {
            NetworkCapabilities q = c.getNetworkCapabilities(n);
            if (q != null && q.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) && !q.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) return n;
        }
        return null;
    }

    @Override
    public void une(DatagramSocket s) throws IOException {
        Network n = wifi();
        if (n != null) n.bindSocket(s);
    }

    @Override
    public void une(Socket s) throws IOException {
        Network n = wifi();
        if (n != null) n.bindSocket(s);
    }
}
