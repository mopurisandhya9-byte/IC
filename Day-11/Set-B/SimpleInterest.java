import java.util.Scanner;

class SimpleInterest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        double p, r, t, si, total;

        System.out.print("Enter principal: ");
        p = sc.nextDouble();

        System.out.print("Enter rate: ");
        r = sc.nextDouble();

        System.out.print("Enter time: ");
        t = sc.nextDouble();

        si = (p * r * t) / 100;
        total = p + si;

        System.out.println("Simple Interest = " + si);
        System.out.println("Total Amount = " + total);
    }
}