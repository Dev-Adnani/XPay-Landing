"use client";

import { motion } from 'framer-motion';
import { GridPattern } from '@/components/ui/grid-pattern';

type Testimonial = {
	name: string;
	role: string;
	image: string;
	company: string;
	quote: string;
};

const testimonials: Testimonial[] = [
	{
		quote:
			'Cheers to the xPay crew for their top-notch product! Transitioning from other services to xPay was a breeze - appreciate the streamlined process and clear API documentation.',
		name: 'Shubham Sinha',
		role: 'Co-Founder',
		company: 'Peppyhop',
		image: 'https://media.licdn.com/dms/image/v2/D5603AQG5Nz3uy6GTmA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1712735893333?e=1765411200&v=beta&t=hjWytVuj0034Jbwu99AObKD_e_QKRZ-whsaGza2-39o',
	},
	{
		quote:
			"The team at xPay has made integration a breeze. Their prompt support had us up and running in no time. It's simplicity done right.",
		name: 'Prateek Sachan',
		role: 'Co-Founder',
		company: 'Bolna',
		image: 'https://media.licdn.com/dms/image/v2/C5603AQFzCrAAJIE_aA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1516446795529?e=1765411200&v=beta&t=a4SGTgTvyAQjER9dEO14_7EkSedDmVXcW6HX4m8557w',
	},
	{
		quote:
			"Absolutely thrilled with the quick service! My first sale of $600 was sourced seamlessly through xPay, and I'm excited for more sales this week. Big thanks to the team for making this happen!",
		name: 'Gaurav Toora',
		role: 'Founder',
		company: 'Rhym',
		image: 'https://media.licdn.com/dms/image/v2/D5603AQHmuhU9o27Jwg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1724244444017?e=1765411200&v=beta&t=hneZ45XPqButV_Z444lLzsQPZTXHCFoYh7dXqGJAUj0',
	},
];

export function TestimonialsSection() {
	return (
		<section className="relative w-full py-12">
			<div className="container mx-auto px-4">
				<div className="space-y-8">
				<div className="flex flex-col gap-2">
					<h1 className="text-2xl font-bold tracking-wide text-balance md:text-3xl lg:text-4xl xl:text-5xl">
						Testimonials
					</h1>
					<p className="text-muted-foreground text-sm md:text-base">
						See how businesses are thriving with xPay — real stories, real
						impact, real growth.
					</p>
				</div>
				<div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
					{testimonials.map(({ name, role, company, quote, image }, index) => (
						<motion.div
							initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
							whileInView={{
								filter: 'blur(0px)',
								translateY: 0,
								opacity: 1,
							}}
							viewport={{ once: true }}
							transition={{ delay: 0.1 * index + 0.1, duration: 0.8 }}
							key={index}
							className="border-foreground/25 relative grid grid-cols-[auto_1fr] gap-x-3 overflow-hidden border border-dashed p-4"
						>
							<div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full">
								<GridPattern
									width={25}
									height={25}
									x={-12}
									y={4}
									strokeDasharray="3"
									className="stroke-foreground/10 absolute inset-0 h-full w-full"
								/>
							</div>
							<img
								alt={name}
								src={image}
								loading="lazy"
								className="size-9 rounded-full"
							/>
							<div>
								<div className="-mt-0.5 -space-y-0.5">
									<p className="text-sm md:text-base">{name}</p>
									<span className="text-muted-foreground block text-[11px] font-light tracking-tight">
										{role} at {company}
									</span>
								</div>
								<blockquote className="mt-3">
									<p className="text-foreground text-sm font-light tracking-wide">
										{quote}
									</p>
								</blockquote>
							</div>
						</motion.div>
					))}
				</div>
				</div>
			</div>
		</section>
	);
}
