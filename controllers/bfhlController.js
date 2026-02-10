import { ai } from "../config/aiConfig.js";
import { isIntArray } from "../utils/validate.js";

export const bfhlController = async (req, res) => {
  try {
    const body = req.body;
    const reqKeys = Object.keys(body);

    if (reqKeys.length != 1) {
      return res.status(400).json({
        is_success: false,
        message: "More than one operation provided",
      });
    }

    const key = reqKeys[0];
    const reqValue = body[key];

    switch (key) {
      case "fibonacci": {
        if (typeof reqValue !== "number" || reqValue < 0) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid Input",
          });
        }
        const fib = [];
        let num1 = 0;
        let num2 = 1;
        for (let i = 0; i < reqValue; i++) {
          fib.push(num1);
          let temp = num1;
          num1 = num2;
          num2 = temp + num2;
        }

        return res.status(200).json({
          is_success: true,
          official_email: process.env.CHITKARA_EMAIL,
          data: fib,
        });
      }

      case "prime": {
        if (!isIntArray(reqValue)) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid Input",
          });
        }

        const isPrime = (n) => {
          if (n < 2) return false;
          for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
          }
          return true;
        };

        const primes = reqValue.filter(isPrime);
        return res.status(200).json({
          is_success: true,
          official_email: process.env.CHITKARA_EMAIL,
          data: primes,
        });
      }

      case "hcf": {
        if (!isIntArray(reqValue)) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid Input",
          });
        }

        const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

        const hcf = reqValue.reduce((acc, num) => gcd(acc, num));

        return res.status(200).json({
          is_success: true,
          official_email: process.env.CHITKARA_EMAIL,
          data: hcf,
        });
      }

      case "lcm": {
        if (!isIntArray(reqValue)) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid Input",
          });
        }

        const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

        const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);

        const finalLcm = reqValue.reduce((acc, num) => lcm(acc, num));

        return res.status(200).json({
          is_success: true,
          official_email: process.env.CHITKARA_EMAIL,
          data: finalLcm,
        });
      }

      case "AI": {
        if (typeof reqValue != "string" || reqValue.trim() === "") {
          return res.status(400).json({
            is_success: false,
            message: "Invalid Input",
          });
        }

        try {
          const prompt = `Answer in One Word only: ${reqValue}`;
          const result = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
          });

          const responseData = result.text.trim();

          const singleWord = responseData.split(/\s+/)[0];
          return res.status(200).json({
            is_success: true,
            official_email: process.env.CHITKARA_EMAIL,
            data: singleWord,
          });
        } catch (error) {
          console.error(error);
          return res.status(500).json({
            is_success: false,
            message: `AI service error: ${error.message}`,
          });
        }
      }
      default:
        return res.status(400).json({
          is_success: false,
          message: "Invalid Request",
        });
    }
  } catch (error) {
    console.error(`BFHL controller errror: ${error}`);
    return res.status(500).json({
      is_success: false,
      message: `Internal Server Error`,
    });
  }
};
