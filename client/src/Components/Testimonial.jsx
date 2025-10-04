export default function Testimonials() {
    return (
        <div className="px-4 py-20 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h2 className="text-4xl font-extrabold text-indigo-100 mb-4">
                    What Our Users Say
                </h2>
                <p className="text-lg text-indigo-300">
                    Hear from creators, influencers, and entrepreneurs who use our AI tools every day.
                </p>
            </div>

            {/* Testimonial Cards */}
            <div className="flex flex-wrap items-center justify-center gap-8">
                {[
                    {
                        name: 'Donald Jackman',
                        role: 'Content Creator',
                        img: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100',
                        text: "Imagify makes content creation a breeze. It's intuitive, fast, and saves me hours every week. Couldn’t recommend it more!",
                    },
                    {
                        name: 'Richard Nelson',
                        role: 'Instagram Influencer',
                        img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100',
                        text: "This tool completely streamlined my workflow. It’s not just smart — it feels like magic sometimes. Absolutely love it!",
                    },
                    {
                        name: 'James Washington',
                        role: 'Digital Content Creator',
                        img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop',
                        text: "Everything I need is in one place. Imagify’s AI tools helped level up the quality of my posts and videos instantly.",
                    },
                ].map((testimonial, idx) => (
                    <div
                        key={idx}
                        className="w-80 text-sm rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg p-6 hover:scale-[1.02] transition-transform duration-300"
                    >
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-4">
                            <img
                                className="h-12 w-12 rounded-full border-2 border-indigo-300/40"
                                src={testimonial.img}
                                alt={testimonial.name}
                            />
                            <div>
                                <h3 className="text-indigo-100 font-semibold text-base">{testimonial.name}</h3>
                                <p className="text-indigo-300 text-xs">{testimonial.role}</p>
                            </div>
                        </div>

                        {/* Stars */}
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} width="18" height="18" fill="none" viewBox="0 0 22 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346L10.525.464Z"
                                        fill="#FBBF24"
                                    />
                                </svg>
                            ))}
                        </div>

                        {/* Review Text */}
                        <p className="text-indigo-200 text-sm leading-relaxed">{testimonial.text}</p>

                        {/* Read more */}
                        <a href="#" className="inline-block mt-5 text-indigo-400 text-sm underline underline-offset-2 hover:text-indigo-300 transition-colors">
                            Read more
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
