import { Head } from "vite-react-ssg";
import ReviewGenerator from "../home/ReviewGenerator";

function ReviewPage() {
  return (
    <>
      <Head>
        <title>Write a Google Review | Sonam Roy Makeup Academy</title>
        <meta
          name="description"
          content="Share your experience with Sonam Roy Makeup Academy in Gaya by writing a Google review."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <section className="min-h-screen bg-[#fffdf9] px-3 py-4 sm:px-4">
        <div className="mx-auto max-w-6xl">
          <ReviewGenerator />
        </div>
      </section>
    </>
  );
}

export default ReviewPage;