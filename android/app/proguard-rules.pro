# Keep WebView JS bridge methods intact if minification is enabled later.
-keepattributes JavascriptInterface
-keepclassmembers class app.kofferforscher.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
