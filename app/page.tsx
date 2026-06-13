import Image from "next/image";
import Navbar from "./components/Navbar";
import Imageholder from "./components/Imageholder";
import Imagecontent from "./components/Imagecontent";
import Longimg from "./components/Longimg";
import ImageholderRight from "./components/ImageholderRight";
import Footer from "./components/Footer";

export default function Home() {
  return (
   <div>
    <Navbar/>
    <Imageholder/>
    <ImageholderRight
    imageSrc="/images/hero2.webp"
    title=""
    description="Jvj Opticals in Rajapalayam, Virudhunagar is a dedicated optician located in Rajapalayam, Virudhunagar. Operating from Monday to Saturday between 9:30 am and 8:30 pm and remaining closed on Sunday, they strive to deliver high-quality healthcare services to patients of all ages. Their mission is to provide the best possible care for their patients’ vision and eye health. Jvj Opticals is conveniently located near Thraupathi Amman Kovil, ensuring easy access for patients and saving them valuable time and effort. They cater to a wide range of medical needs, including eye exams, contact lens fittings, and eyewear prescriptions, and are rated 5.0 stars based on 79 reviews."
    />
    <Imagecontent
    imageSrc="/images/image1.webp"
    title="Summery"
    description="Jvj Opticals in Rajapalayam, Virudhunagar provides high-quality eye care services for patients of all ages, supported by a team of skilled professionals focused on patient-centered care.Their services include comprehensive eye exams, contact lens fittings, eyewear prescriptions, and surgical procedures to support overall eye health.Patients can choose from various packages based on their needs. Located near Thraupathi Amman Kovil, the clinic is easily accessible and accepts most major insurance plans along with flexible payment options.Jvj Opticals is a reliable choice for high-quality eye care services."
    />

    <Longimg/>
    <Imagecontent
    imageSrc="/images/direction.webp"
    title="where can you find me"
    description="Jvj Opticals is located in Rajapalayam, Virudhunagar, which is easily accessible from different parts of the city. Patients can reach the optician by car or public transportation. The clinic is situated near Thraupathi Amman Kovil, making it easy to find. Additionally, the location is wheelchair accessible, ensuring convenience for patients with disabilities."
    />
    <ImageholderRight
    imageSrc="/images/image3.webp"
    title="Test Packages"
    description="Jvj Opticals offers a variety of packages tailored to patients' needs and budget. They have a service catalog with detailed pricing and package information. Patients can choose from different packages depending on their specific needs and preferences. These packages include comprehensive eye exams, contact lens fittings, and eyewear prescriptions."
    
    />
    <Imagecontent
    imageSrc="/images/image2.webp"
    title="Service offered"
    description="At Jvj Opticals in Rajapalayam, patients can expect to receive top-notch eye care services such as comprehensive eye exams, contact lens fittings, and eyewear prescriptions. Their professionals are highly skilled and well-versed in their respective domains. Additionally, they offer a range of surgical procedures including cataract surgery, LASIK, and glaucoma surgery. Along with treatments and surgeries, Jvj Opticals offers a range of procedures to support patient health and well-being, including vision therapy, orthokeratology, and low vision services, ensuring a full spectrum of care."
    />
    <Footer/>
   </div>
  );
}
