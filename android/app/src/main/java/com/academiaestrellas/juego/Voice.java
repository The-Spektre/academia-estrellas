package com.academiaestrellas.juego;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;

import java.util.Locale;

/** Lee las historias con la voz en español del propio dispositivo. */
public class Voice {
    private final Handler main = new Handler(Looper.getMainLooper());
    private TextToSpeech tts;
    private boolean ready;
    private Runnable waiting;

    Voice(Context context) {
        tts = new TextToSpeech(context.getApplicationContext(), status -> main.post(() -> {
            if (status != TextToSpeech.SUCCESS || tts == null) return;
            int r = tts.setLanguage(new Locale("es", "ES"));
            if (r < TextToSpeech.LANG_AVAILABLE) r = tts.setLanguage(new Locale("es"));
            ready = r >= TextToSpeech.LANG_AVAILABLE;
            if (ready && waiting != null) waiting.run();
            waiting = null;
        }));
    }

    @JavascriptInterface
    public void speak(String text, float pitch, float rate) {
        main.post(() -> {
            Runnable say = () -> {
                if (tts == null) return;
                tts.setPitch(pitch);
                tts.setSpeechRate(rate);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "historia");
            };
            if (ready) say.run();
            else waiting = say;
        });
    }

    @JavascriptInterface
    public void stop() {
        main.post(() -> {
            waiting = null;
            if (tts != null) tts.stop();
        });
    }

    void shutdown() {
        if (tts != null) tts.shutdown();
        tts = null;
        ready = false;
    }
}
