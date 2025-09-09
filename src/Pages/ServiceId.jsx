import React from 'react'
import HeroSection from '../Componet/Part1'
import ServiceOverview from '../Componet/Part2'
import About from "../Componet/Aboy1";


const ServiceId = () => {
    
    return (
        <div>
            {/* <HeroSection /> */}
             <About
        header="Packages"
                url="https://demo.farost.net/wiseguard/wp-content/uploads/slider-5-small.webp"

        btntext="How I Do Start"
        btntext2="Watch Video"
        main="Home"
        texter="Packages & Pricing"
        text="Not only will this reduce the probability of crime happening on your property, it will reduce or eliminate any liability that falls on you if you can show you have solid, well-designed commercial building security systems in place."
      />
            <div>
                <ServiceOverview
                texter1="From the engineering process to the final customer training, we treat our customers like our partner because that’s the Safe and Sound Security way. When it comes to providing the best security system services for the enterprise sector, no one knows the landscape better than security. We’ve worked with national level enterprises to local businesses and everything in between.

"
                texter="Overview
You can quickly set up or delete access for employees, get access-triggered alerts when certain doors are opened, and quickly find video clips of access events. You can also lock and unlock any door remotely, and even have your business lock itself automatically at closing time. Smart fire alarm systems assist in providing vital protection to businesses, landlords and public sector buildings by enhancing traditional fire detection equipment. Find out how smart fire alarm systems work and what t...

Reliable, professional monitoring ensures your business, inventory and equipment are always protected. Combined with STANLEY Security systems, you have security that goes the extra mile.

service-1
We pride ourselves on going above and beyond for the customer on every project we take on. Whether you’re looking for a surveillance camera installation or an access control system installation, it’s important that the security system installer you choose has the experience and vision to help you achieve your security goals. Our commercial security services are about more than surveillance system installation or alarm system installation. It’s our commitment to customer success before and after the project that sets us apart from our competitors. When we tackle a project that integrates a security system, we take a wholistic approach to installing business security cameras, Access Control Systems, commercial alarm systems, or cctv cameras."
                    title="Our Security Solutions"
                  url="https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp"

                    services={[
                        "Smarter Business Security",
                        "Fire Detection & Life Safety",
                        "Smart Home Systems",
                    ]}
                    phone="02 01061245741"
                    paragraphs={[
                        "You can quickly set up or delete access for employees, get access-triggered alerts when certain doors are opened, and quickly find video clips of access events. You can also lock and unlock any door remotely, and even have your business lock itself automatically at closing time. Smart fire alarm systems assist in providing vital protection to businesses, landlords and public sector buildings by enhancing traditional fire detection equipment. Find out how smart fire alarm systems work and what t...",
                        "Reliable, professional monitoring ensures your business, inventory and equipment are always protected. Combined with STANLEY Security systems, you have security that goes the extra mile.",
                    ]}

                    sliderImages={[
                        [
                            "https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp",
                            "https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp",
                        ],
                        [
                            "https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp",
                            "https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp",
                        ],
                    ]}
                    chartData={[
                        { name: "CCTV", value: 30, color: "#00338D" },
                        { name: "Access Control", value: 25, color: "#AECA2E" },
                    ]}
                    brochureLinks={[
                        { label: "Our Report 2023", link: "/brochure/report2023.pdf" },
                        { label: "Company Brochure", link: "/brochure/company.pdf" },
                    ]}
                    caseStudies={[1, 2, 3, 4, 5, 6]}
                    heroSection={true}
                />

            </div>

        </div>
    )
}

export default ServiceId
