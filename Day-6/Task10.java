import java.sql.*;
import java.util.Scanner;

public class Task10 {
    public static void main(String[] args) throws Exception {
        Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/product", "root", "mysql@123");
        Scanner sc = new Scanner(System.in);

        System.out.println("1.Register 2.Display 3.Search ID 4.Search Disease");
        System.out.println("5.Update Doctor 6.Delete Patient 7.Doctor Patients");
        int ch = sc.nextInt();

        if (ch == 1) {
            PreparedStatement ps = con.prepareStatement("INSERT INTO patients VALUES(?,?,?,?,?)");
            System.out.print("Patient ID: ");
            ps.setInt(1, sc.nextInt());
            System.out.print("Patient Name: ");
            ps.setString(2, sc.next());
            System.out.print("Age: ");
            ps.setInt(3, sc.nextInt());
            System.out.print("Disease: ");
            ps.setString(4, sc.next());
            System.out.print("Doctor Name: ");
            ps.setString(5, sc.next());
            System.out.println(ps.executeUpdate() + " patient registered");
        } else if (ch >= 2 && ch <= 4 || ch == 7) {
            String sql = ch == 2 ? "SELECT * FROM patients"
                    : ch == 3 ? "SELECT * FROM patients WHERE patient_id=?"
                            : ch == 4 ? "SELECT * FROM patients WHERE disease=?"
                                    : "SELECT * FROM patients WHERE doctor_name=?";

            PreparedStatement ps = con.prepareStatement(sql);
            if (ch == 3) {
                System.out.print("Patient ID: ");
                ps.setInt(1, sc.nextInt());
            } else if (ch == 4) {
                System.out.print("Disease: ");
                ps.setString(1, sc.next());
            } else if (ch == 7) {
                System.out.print("Doctor Name: ");
                ps.setString(1, sc.next());
            }

            ResultSet rs = ps.executeQuery();
            if (rs.next())
                System.out.println(rs.getInt(1) + " " + rs.getString(2) + " " +
                        rs.getInt(3) + " " + rs.getString(4) + " " + rs.getString(5));
            else
                System.out.println("No patient found");
        } else if (ch == 5) {
            PreparedStatement ps = con.prepareStatement(
                    "UPDATE patients SET doctor_name=? WHERE patient_id=?");
            System.out.print("New Doctor Name: ");
            ps.setString(1, sc.next());
            System.out.print("Patient ID: ");
            ps.setInt(2, sc.nextInt());
            System.out.println(ps.executeUpdate() + " patient updated");
        } else if (ch == 6) {
            PreparedStatement ps = con.prepareStatement(
                    "DELETE FROM patients WHERE patient_id=?");
            System.out.print("Patient ID: ");
            ps.setInt(1, sc.nextInt());
            System.out.println(ps.executeUpdate() + " patient deleted");
        } else
            System.out.println("Invalid choice");

        con.close();
        sc.close();
    }
}