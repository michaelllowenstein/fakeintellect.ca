import "dotenv/config";
import { query, closePool } from "../db/pool";
import { sendNewsletterMail } from "./mail";
import { randomBytes, createHash } from "node:crypto";
async function main() {
  const email = process.env.MOCK_SUBSCRIBER_EMAIL?.trim().toLowerCase();
  const base = process.env.NEWSLETTER_PUBLIC_URL;
  if (!email || !base)
    throw new Error("Set MOCK_SUBSCRIBER_EMAIL and NEWSLETTER_PUBLIC_URL");
  const token = randomBytes(32).toString("hex");
  const result = await query(
    `UPDATE newsletter_subscribers SET unsubscribe_hash=$2 WHERE email=$1 AND is_confirmed=true AND unsubscribed_at IS NULL RETURNING email`,
    [email, createHash("sha256").update(token).digest("hex")],
  );
  if (!result.rowCount) throw new Error("Subscriber is not confirmed");
  await sendNewsletterMail(
    email,
    "FakeIntellect test dispatch",
    `This is a test newsletter.\nUnsubscribe: ${base}/api/v1/newsletter/unsubscribe?token=${token}`,
  );
  console.log("Test dispatch accepted by SMTP");
}
main()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(closePool);
