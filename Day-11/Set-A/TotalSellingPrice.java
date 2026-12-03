import java.util.Scanner;

public class TotalSellingPrice {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
         
        double cp , profit, sp;
        System.out.println("Enter cost price:");
        cp = sc.nextDouble();
        
        System.out.println("Enter profit percentage:");
        profit = sc.nextDouble();

        sp = cp + (cp*profit /100);

        System.out.println("Selling Price:" + sp);

    }
}
