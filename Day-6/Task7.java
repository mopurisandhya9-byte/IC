import java.sql.*;
import java.util.Scanner;

public class Task7 {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/product";
        String username = "root", pass = "mysql@123";

        try {
            Connection con = DriverManager.getConnection(url, username, pass);
            Scanner sc = new Scanner(System.in);
            System.out.println("Database connected");

            String q1 = "INSERT INTO bank_accounts VALUES(?,?,?,?)";
            PreparedStatement ps = con.prepareStatement(q1);

            System.out.println("Enter ID, name, type and balance:");
            ps.setInt(1, sc.nextInt());
            ps.setString(2, sc.next());
            ps.setString(3, sc.next());
            ps.setDouble(4, sc.nextDouble());
            ps.executeUpdate();
            System.out.println("Account created");

            ResultSet rs = con.prepareStatement("SELECT * FROM bank_accounts").executeQuery();
            if (rs.next())
                System.out.println(rs.getInt(1) + " " + rs.getString(2) + " " +
                        rs.getString(3) + " " + rs.getDouble(4));

            System.out.println("Enter account ID to search:");
            int id = sc.nextInt();
            PreparedStatement ps2 = con.prepareStatement(
                    "SELECT * FROM bank_accounts WHERE account_id=?");
            ps2.setInt(1, id);
            ResultSet rs2 = ps2.executeQuery();

            if (rs2.next())
                System.out.println(rs2.getInt(1) + " " + rs2.getString(2) + " " +
                        rs2.getString(3) + " " + rs2.getDouble(4));
            else
                System.out.println("Account not found");

            System.out.println("Enter account ID and deposit amount:");
            int id2 = sc.nextInt();
            double deposit = sc.nextDouble();
            PreparedStatement ps3 = con.prepareStatement(
                    "UPDATE bank_accounts SET balance=balance+? WHERE account_id=?");
            ps3.setDouble(1, deposit);
            ps3.setInt(2, id2);
            System.out.println(ps3.executeUpdate() > 0 ? "Deposit successful" : "Account not found");

            System.out.println("Enter account ID and withdrawal amount:");
            int id3 = sc.nextInt();
            double amount = sc.nextDouble();
            PreparedStatement ps4 = con.prepareStatement(
                    "SELECT balance FROM bank_accounts WHERE account_id=?");
            ps4.setInt(1, id3);
            ResultSet rs3 = ps4.executeQuery();

            if (rs3.next()) {
                double balance = rs3.getDouble(1);
                if (amount > 0 && amount <= balance) {
                    PreparedStatement ps5 = con.prepareStatement(
                            "UPDATE bank_accounts SET balance=balance-? WHERE account_id=?");
                    ps5.setDouble(1, amount);
                    ps5.setInt(2, id3);
                    ps5.executeUpdate();
                    System.out.println("Withdrawal successful");
                } else
                    System.out.println("Insufficient balance or invalid amount");

                PreparedStatement ps6 = con.prepareStatement(
                        "SELECT balance FROM bank_accounts WHERE account_id=?");
                ps6.setInt(1, id3);
                ResultSet rs4 = ps6.executeQuery();
                if (rs4.next())
                    System.out.println("Updated Balance: " + rs4.getDouble(1));
            } else
                System.out.println("Account not found");

            con.close();
            sc.close();
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}