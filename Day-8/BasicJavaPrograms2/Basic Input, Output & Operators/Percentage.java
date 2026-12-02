// Source code is decompiled from a .class file using FernFlower decompiler (from Intellij IDEA).
import java.util.Scanner;

class Percentage {
   Percentage() {
   }

   public static void main(String[] var0) {
      Scanner var1 = new Scanner(System.in);
      System.out.print("Enter five subject marks: ");
      int var2 = var1.nextInt();
      int var3 = var1.nextInt();
      int var4 = var1.nextInt();
      int var5 = var1.nextInt();
      int var6 = var1.nextInt();
      int var7 = var2 + var3 + var4 + var5 + var6;
      double var8 = (double)var7 / (double)5.0F;
      System.out.println("Total marks = " + var7);
      System.out.println("Percentage = " + var8 + "%");
   }
}