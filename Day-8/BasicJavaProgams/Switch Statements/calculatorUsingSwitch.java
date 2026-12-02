public class calculatorUsingSwitch {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;
        char op = '+';

        switch (op) {
            case '+':
                System.out.println("addition :" + (x + y));
                break;
            case '-':
                System.out.println("substraction :" + (x - y));
                break;
            case '*':
                System.out.println("multiplication :" + (x * y));
                break;
            case '/':
                System.out.println("addition :" + (x / y));
                break;
            default:
                System.out.println("Invalid Operater");
                break;
        }
    }
}