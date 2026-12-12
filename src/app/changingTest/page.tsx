import { Metadata } from "next";
import { getAge } from "@/utills/age";

export const metadata: Metadata = {
	title: "You are not ment to be here...",
	description: `This page should not be accessed by anyone, if you are here, please leave.`,
	icons: {
		icon: "/logo.png",
	},
};

export default function Page() {
	return (
		<main id="main" className="px-5 pb-24">
			<section className="mt-16 mb-4 flex flex-col items-center text-center min-[1080px]:mt-24">
				<h1 className="m-0 w-full text-[clamp(2.25rem,11vw,3.75rem)] font-bold tracking-tight text-white">
					This page is a test for one of my sites I am working on.
				</h1>
				<p className="m-0 mt-2 w-full text-2xl text-(--primary-color) max-[480px]:text-xl">
					Instance: 1.
				</p>
			</section>
		</main>
	);
}
