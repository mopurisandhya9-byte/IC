
public class Armstrong {
    public static void main(String[] args) {

        int num = 1677;
        int original = num;
        int sum = 0;
        int digit;

        while (num > 0) {
            digit = num % 10;
            sum = sum + (digit * digit * digit);
            num = num / 10;
        }

        if (original == sum) {
            System.out.println("Armstrong Number");
        } else {
            System.out.println("Not an Armstrong Number");
        }
    }
}
