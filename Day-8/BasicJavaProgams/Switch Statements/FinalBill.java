
import java.util.Scanner;

public class FinalBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter product price: ");
        double price = sc.nextDouble();

        System.out.print("Enter category (electronics/clothing/grocery): ");
        String category = sc.next().toLowerCase();

        double discount = 0;

        switch (category) {
            case "electronics":
                discount = 10;
                break;

            case "clothing":
                discount = 20;
                break;

            case "grocery":
                discount = 5;
                break;

            case "others":
                discount = 0;
                break;

            default:
                System.out.println("Invalid category");
                return;
        }

        double discountAmount = price * discount / 100;
        double finalBill = price - discountAmount;

        System.out.println("Discount: " + discountAmount);
        System.out.println("Final Bill: " + finalBill);
    }
}
