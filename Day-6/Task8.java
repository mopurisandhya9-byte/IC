import java.sql.*;
import java.util.Scanner;

public class Task8 {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/product";
        String username = "root", pass = "mysql@123";

        try {
            Connection con = DriverManager.getConnection(url, username, pass);
            Scanner sc = new Scanner(System.in);
            System.out.println("Database connected");

            String q1 = "INSERT INTO books VALUES(?,?,?,?,?)";
            PreparedStatement ps = con.prepareStatement(q1);

            System.out.println("Enter book ID, name, author, category and copies:");
            ps.setInt(1, sc.nextInt());
            ps.setString(2, sc.next());
            ps.setString(3, sc.next());
            ps.setString(4, sc.next());
            ps.setInt(5, sc.nextInt());
            ps.executeUpdate();
            System.out.println("Book added successfully");

            ResultSet rs = con.prepareStatement("SELECT * FROM books").executeQuery();
            if (rs.next())
                System.out.println(rs.getInt(1) + " " + rs.getString(2) + " " +
                        rs.getString(3) + " " + rs.getString(4) + " " + rs.getInt(5));

            System.out.println("Enter book ID to search:");
            int id = sc.nextInt();
            PreparedStatement ps2 = con.prepareStatement(
                    "SELECT * FROM books WHERE book_id=?");
            ps2.setInt(1, id);
            ResultSet rs2 = ps2.executeQuery();

            if (rs2.next())
                System.out.println(rs2.getString(2) + " " + rs2.getString(3) +
                        " " + rs2.getString(4) + " " + rs2.getInt(5));
            else
                System.out.println("Book ID not found");

            System.out.println("Enter author name:");
            String author = sc.next();
            PreparedStatement ps3 = con.prepareStatement(
                    "SELECT * FROM books WHERE author=?");
            ps3.setString(1, author);
            ResultSet rs3 = ps3.executeQuery();

            if (rs3.next())
                System.out.println(rs3.getInt(1) + " " + rs3.getString(2));
            else
                System.out.println("Author not found");

            System.out.println("Enter category:");
            String category = sc.next();
            PreparedStatement ps4 = con.prepareStatement(
                    "SELECT * FROM books WHERE category=?");
            ps4.setString(1, category);
            ResultSet rs4 = ps4.executeQuery();

            if (rs4.next())
                System.out.println(rs4.getInt(1) + " " + rs4.getString(2));
            else
                System.out.println("No books found");

            System.out.println("Enter book ID and new copies:");
            int id2 = sc.nextInt(), copies = sc.nextInt();
            PreparedStatement ps5 = con.prepareStatement(
                    "UPDATE books SET available_copies=? WHERE book_id=?");
            ps5.setInt(1, copies);
            ps5.setInt(2, id2);
            System.out.println(ps5.executeUpdate() > 0 ? "Copies updated successfully" : "Book not found");

            PreparedStatement ps6 = con.prepareStatement(
                    "SELECT * FROM books WHERE available_copies=0");
            ResultSet rs5 = ps6.executeQuery();

            if (rs5.next())
                System.out.println("Unavailable Book: " + rs5.getString(2));
            else
                System.out.println("All books are available");

        } catch (Exception e) {
            System.out.println(e);
        }
    }
}