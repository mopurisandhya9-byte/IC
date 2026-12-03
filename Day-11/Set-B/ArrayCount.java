import java.util.Scanner;

class ArrayCount {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n, positive = 0, negative = 0, zero = 0;

        System.out.print("Enter array size: ");
        n = sc.nextInt();

        int a[] = new int[n];

        System.out.println("Enter array elements:");

        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();

            if (a[i] > 0) {
                positive++;
            }
            else if (a[i] < 0) {
                negative++;
            }
            else {
                zero++;
            }
        }

        System.out.println("Positive = " + positive);
        System.out.println("Negative = " + negative);
        System.out.println("Zeros = " + zero);
    }
}
