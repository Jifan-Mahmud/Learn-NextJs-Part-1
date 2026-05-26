import Image from "next/image";
import cano from "../../assets/cano.jpg";
const AboutPage = () => {
    return (
        <div>
            <h2> I am About </h2>
            <Image src="https://images.unsplash.com/photo-1777997829706-9a493e3da02e" alt="image" width={500} height={300}></Image>
            <Image src="/don.jpg" alt="don.jpg" width={500} height={300}></Image>
            <Image src={cano} alt="cano" height={300} width={500}></Image>
        </div>
    );
};

export default AboutPage;