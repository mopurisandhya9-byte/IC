
import java.util.Scanner;

class MissingNumber {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n, sum = 0;

        System.out.print("Enter N: ");
        n = sc.nextInt();

        int a[] = new int[n - 1];

        System.out.println("Enter array elements:");

        for (int i = 0; i < n - 1; i++) {
            a[i] = sc.nextInt();
            sum = sum + a[i];
        }

        int expectedSum = n * (n + 1) / 2;

        int missing = expectedSum - sum;

        System.out.println("Missing Number = " + missing);
    }
}
