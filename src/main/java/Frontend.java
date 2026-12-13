import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import java.net.URL;

public class Frontend extends Application {

    @Override
    public void start(Stage primaryStage) {
        WebView webView = new WebView();
        WebEngine webEngine = webView.getEngine();

        URL url = getClass().getResource("/ui/Dashboard.html");
        if (url != null) {
            webEngine.load(url.toExternalForm());
        } else {
            System.out.println("HTML dosyası bulunamadı! Klasör yolunu kontrol et.");
        }

        Scene scene = new Scene(webView, 1440, 900);
        primaryStage.setTitle("Project Logi");
        primaryStage.setScene(scene);
        primaryStage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}