
public class Calculator {
    public static void main(String[] args) {

        int a = 20;
        int b = 10;
        char op = '+';

        switch (op) {

            case '+':
                System.out.println("Addition = " + (a + b));
                break;

            case '-':
                System.out.println("Subtraction = " + (a - b));
                break;

            case '*':
                System.out.println("Multiplication = " + (a * b));
                break;

            case '/':
                System.out.println("Division = " + (a / b));
                break;

            default:
                System.out.println("Invalid Operator");
        }
    }
}
