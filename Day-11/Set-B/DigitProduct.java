import java.util.Scanner;

class DigitProduct {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n, digit, product = 1;

        System.out.print("Enter a number: ");
        n = sc.nextInt();

        n = Math.abs(n);

        if (n == 0) {
            product = 0;
        }

        while (n > 0) {
            digit = n % 10;
            product = product * digit;
            n = n / 10;
        }

        System.out.println("Product of digits = " + product);
    }
}