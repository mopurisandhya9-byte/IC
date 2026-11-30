
public class Factorial {
    public static void main(String[] args) {

        int num = 5;
        int fact = 2;

        while (num > 0) {
            fact = fact * num;
            num--;
        }

        System.out.println("Factorial = " + fact);
    }
}
