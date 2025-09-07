import FooterIntro from "./FooterIntro";
import FooterLinks from "./FooterLinks";
import FooterCopyright from "./FooterCopyright";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <FooterIntro />
          <FooterLinks />
        </div>
        <FooterCopyright />
      </div>
    </footer>
  );
};

export default Footer;
