package com.stronguer97.sietevidas;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Guarda y abre la copia de seguridad con el selector de archivos de Android. No necesita permisos. */
@CapacitorPlugin(name = "Copia")
public class CopiaPlugin extends Plugin {

    /** Una partida ocupa pocos KB: más que esto no es una copia nuestra. */
    private static final int TOPE = 2_000_000;

    @PluginMethod
    public void guardar(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, call.getString("nombre", "siete-vidas.json"));
        startActivityForResult(call, intent, "guardado");
    }

    @ActivityCallback
    private void guardado(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = destino(result);
        JSObject respuesta = new JSObject();
        respuesta.put("ok", uri != null);
        if (uri == null) {
            call.resolve(respuesta);
            return;
        }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("Sin acceso al archivo");
            out.write(call.getString("texto", "").getBytes(StandardCharsets.UTF_8));
            out.flush();
        } catch (Exception e) {
            call.reject("No se ha podido guardar", e);
            return;
        }
        call.resolve(respuesta);
    }

    @PluginMethod
    public void abrir(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        startActivityForResult(call, intent, "abierto");
    }

    @ActivityCallback
    private void abierto(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = destino(result);
        JSObject respuesta = new JSObject();
        if (uri == null) {
            call.resolve(respuesta);
            return;
        }
        try (InputStream in = getContext().getContentResolver().openInputStream(uri)) {
            if (in == null) throw new IOException("Sin acceso al archivo");
            ByteArrayOutputStream datos = new ByteArrayOutputStream();
            byte[] buffer = new byte[16384];
            int leido;
            while ((leido = in.read(buffer)) != -1) {
                datos.write(buffer, 0, leido);
                if (datos.size() > TOPE) throw new IOException("Archivo demasiado grande");
            }
            respuesta.put("texto", new String(datos.toByteArray(), StandardCharsets.UTF_8));
        } catch (Exception e) {
            call.reject("No se ha podido abrir", e);
            return;
        }
        call.resolve(respuesta);
    }

    /** Deja el vídeo en la caché y abre el menú de compartir de Android. */
    @PluginMethod
    public void compartir(PluginCall call) {
        String datos = call.getString("datos");
        String tipo = call.getString("tipo", "video/mp4");
        String nombre = call.getString("nombre", "siete-vidas.mp4").replaceAll("[^A-Za-z0-9._-]", "_");
        if (datos == null) {
            call.reject("Falta el vídeo");
            return;
        }
        try {
            File carpeta = new File(getContext().getCacheDir(), "compartir");
            if (!carpeta.exists() && !carpeta.mkdirs()) throw new IOException("Sin carpeta");
            File[] viejos = carpeta.listFiles();
            if (viejos != null) for (File viejo : viejos) viejo.delete();
            File archivo = new File(carpeta, nombre);
            try (FileOutputStream out = new FileOutputStream(archivo)) {
                out.write(Base64.decode(datos, Base64.DEFAULT));
            }
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", archivo);
            Intent enviar = new Intent(Intent.ACTION_SEND);
            enviar.setType(tipo);
            enviar.putExtra(Intent.EXTRA_STREAM, uri);
            enviar.setClipData(ClipData.newRawUri(nombre, uri));
            enviar.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent menu = Intent.createChooser(enviar, "Compartir la jugada");
            menu.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(menu);
        } catch (Exception e) {
            call.reject("No se ha podido compartir", e);
            return;
        }
        call.resolve();
    }

    private Uri destino(ActivityResult result) {
        Intent datos = result.getData();
        return result.getResultCode() == Activity.RESULT_OK && datos != null ? datos.getData() : null;
    }
}
