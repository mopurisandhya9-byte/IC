import java.util.Scanner;

public class FirstLastDigit {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n, first, last;

        System.out.println("enter a number:");
        n = sc.nextInt();

        last = n % 10;

        while (n >= 10) {
            n = n / 10;
        }

        first = n;

        System.out.println("First Digit =" + first);
        System.out.println("Last Digit = " + last);
    }
}
