package DBCONNECT;
import java.sql.*;

public class Dbconnect {
    public static void DBC() throws Exception {

        String url = "jdbc:mysql://localhost:3306/product";
        String username = "root";
        String password = "mysql@123";

        Connection con = DriverManager.getConnection(url, username, password);
        System.out.println("Connected ...");
    }
}