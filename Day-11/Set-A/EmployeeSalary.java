
import java.util.Scanner;

class EmployeeSalary {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int hours;
        int salary;

        System.out.print("Enter working hours: ");
        hours = sc.nextInt();

        if (hours <= 40) {
            salary = hours * 200;
        } else {
            salary = (40 * 200) + ((hours - 40) * 300);
        }

        System.out.println("Weekly Salary = Rs." + salary);
    }
}
