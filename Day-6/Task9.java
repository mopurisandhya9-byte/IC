import java.sql.*;
import java.util.Scanner;

public class Task9 {
    public static void main(String[] args) throws Exception {
        Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/product", "root", "mysql@123");
        Scanner sc = new Scanner(System.in);

        System.out.println("1.Insert 2.Display 3.Search ID 4.Customer Orders");
        System.out.println("5.Update Status 6.Pending Orders 7.Delete Cancelled");
        int ch = sc.nextInt();

        if (ch == 1) {
            PreparedStatement ps = con.prepareStatement("INSERT INTO orders VALUES(?,?,?,?,?,?)");
            System.out.print("ID: ");
            ps.setInt(1, sc.nextInt());
            System.out.print("Customer: ");
            ps.setString(2, sc.next());
            System.out.print("Product: ");
            ps.setString(3, sc.next());
            System.out.print("Quantity: ");
            ps.setInt(4, sc.nextInt());
            System.out.print("Amount: ");
            ps.setDouble(5, sc.nextDouble());
            System.out.print("Status: ");
            ps.setString(6, sc.next());
            System.out.println(ps.executeUpdate() + " order inserted");
        } else if (ch == 2 || ch == 6 || ch == 3 || ch == 4) {
            String sql = ch == 2 ? "SELECT * FROM orders"
                    : ch == 6 ? "SELECT * FROM orders WHERE order_status='Pending'"
                            : ch == 3 ? "SELECT * FROM orders WHERE order_id=?"
                                    : "SELECT * FROM orders WHERE customer_name=?";

            PreparedStatement ps = con.prepareStatement(sql);
            if (ch == 3) {
                System.out.print("Order ID: ");
                ps.setInt(1, sc.nextInt());
            } else if (ch == 4) {
                System.out.print("Customer Name: ");
                ps.setString(1, sc.next());
            }

            ResultSet rs = ps.executeQuery();
            if (rs.next())
                System.out.println(rs.getInt(1) + " " + rs.getString(2) + " " +
                        rs.getString(3) + " " + rs.getInt(4) + " " +
                        rs.getDouble(5) + " " + rs.getString(6));
            else
                System.out.println("No orders found");
        } else if (ch == 5) {
            PreparedStatement ps = con.prepareStatement(
                    "UPDATE orders SET order_status=? WHERE order_id=?");
            System.out.print("New Status: ");
            ps.setString(1, sc.next());
            System.out.print("Order ID: ");
            ps.setInt(2, sc.nextInt());
            System.out.println(ps.executeUpdate() + " order updated");
        } else if (ch == 7) {
            PreparedStatement ps = con.prepareStatement(
                    "DELETE FROM orders WHERE order_id=? AND order_status='Cancelled'");
            System.out.print("Order ID: ");
            ps.setInt(1, sc.nextInt());
            System.out.println(ps.executeUpdate() + " order deleted");
        } else
            System.out.println("Invalid choice");

        con.close();
        sc.close();
    }
}