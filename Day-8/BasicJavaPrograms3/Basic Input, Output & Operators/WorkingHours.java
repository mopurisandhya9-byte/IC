
import java.util.Scanner;

public class WorkingHours {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter login hours: ");
        int loginHours = sc.nextInt();

        System.out.print("Enter login minutes: ");
        int loginMinutes = sc.nextInt();

        System.out.print("Enter logout hours: ");
        int logoutHours = sc.nextInt();

        System.out.print("Enter logout minutes: ");
        int logoutMinutes = sc.nextInt();

        int loginTime = loginHours * 60 + loginMinutes;
        int logoutTime = logoutHours * 60 + logoutMinutes;

        int totalMinutes = logoutTime - loginTime;

        int hours = totalMinutes / 60;
        int minutes = totalMinutes % 60;

        System.out.println("Working Hours: " + hours + " hours " + minutes + " minutes");

        sc.close();
    }
}
