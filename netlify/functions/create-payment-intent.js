import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// we can ignore the warning in 'process' -> ESLint warning since VS Code doesn't recognize
// create-payment-intent.js as a Node.js file - it treats it as a frontend code where
// process doesn't exist, but at runtime, it will work because dotenv.config() will load .env
// and Netlify Lambda functions run on Node.js where process is available

export const handler = async (event) => {
   try {
      const { amount } = JSON.parse(event.body); // in Stripe, amount has to be an integer (100 euros => amount:10000)

      const paymentIntent = await stripe.paymentIntents.create({
         amount,
         currency: 'eur',
         payment_method_types: ['card'],
      });
      return {
         statusCode: 200,
         body: JSON.stringify({ paymentIntent }),
      };
   } catch (error) {
      console.log({ error });

      return {
         statusCode: 400,
         body: JSON.stringify({ error: error.message }),
      };
   }
};
