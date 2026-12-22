"use client";

import { usePathname, useRouter } from "next/navigation";
import { FOOTER_CONTENT } from "@/data/siteContent";
import { useSite } from "./SiteContext";

export default function Footer() {
  const { openModal } = useSite();
  const pathname = usePathname();
  const router = useRouter();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof FOOTER_CONTENT.usefulLinks)[number]
  ) => {
    e.preventDefault();
    if ("modalKey" in link && link.modalKey) {
      openModal(link.modalKey);
      return;
    }
    if ("href" in link && link.href) {
      if (link.href === "#contact-footer") {
        document
          .querySelector(link.href)
          ?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (pathname !== "/") {
        router.push(link.href === "#top" ? "/" : `/${link.href}`);
        return;
      }
      if (link.href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document
          .querySelector(link.href)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      id="contact-footer"
      className="bg-[#252531] dark:bg-[#090d14] text-white pt-[70px] border-t border-white/5 transition-colors"
    >
      <div className="max-w-[1170px] mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand Logo (Patil Group only), Bio, Socials */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-block mb-5"
            >
              <img
                src="/images/logo-patil-group.png"
                alt="Patil Group Since 1982"
                className="h-[74px] w-auto object-contain"
              />
            </a>

            <p className="text-[13px] leading-[1.9] text-white/90 text-justify font-normal">
              {FOOTER_CONTENT.bio}
            </p>

            <div className="mt-7 flex items-center gap-4">
              {FOOTER_CONTENT.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  className={`w-[45px] h-[45px] rounded-full border border-white/10 flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:border-[#b19777] overflow-hidden ${
                    soc.whiteBg ? "bg-white" : ""
                  }`}
                >
                  <img
                    src={soc.icon}
                    alt={soc.name}
                    className="w-full h-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <div className="pb-3 mb-5 border-b border-white/10">
              <h6 className="text-[13px] font-medium uppercase tracking-[2px] text-[#b19777]">
                Useful Links
              </h6>
            </div>

            <ul className="space-y-3 text-[13px]">
              {FOOTER_CONTENT.usefulLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={"href" in link && link.href ? link.href : "#"}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#b19777] transition-colors cursor-pointer"
                  >
                    <span className="text-[11px] text-[#888888]">&gt;</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="lg:col-span-5">
            <div className="pb-3 mb-5 border-b border-white/10">
              <h6 className="text-[13px] font-medium uppercase tracking-[2px] text-[#b19777]">
                Contact Details
              </h6>
            </div>

            <div className="space-y-3.5 text-[13px] leading-[1.8] text-white/90">
              <p>
                <strong className="font-semibold text-white">
                  Registered Office :{" "}
                </strong>
                {FOOTER_CONTENT.contact.office}
              </p>

              <p>
                <strong className="font-semibold text-white">
                  Contact No. :{" "}
                </strong>
                {FOOTER_CONTENT.contact.phones.map((phone, i) => (
                  <span key={phone.label}>
                    <a
                      href={phone.href}
                      className="hover:text-[#b19777] transition-colors"
                    >
                      {phone.label}
                    </a>
                    {i < FOOTER_CONTENT.contact.phones.length - 1 ? " , " : ""}
                  </span>
                ))}
              </p>

              <p>
                <strong className="font-semibold text-white">
                  Landline No. :{" "}
                </strong>
                <a
                  href={FOOTER_CONTENT.contact.landline.href}
                  className="hover:text-[#b19777] transition-colors"
                >
                  {FOOTER_CONTENT.contact.landline.label}
                </a>
              </p>

              <p>
                <strong className="font-semibold text-white">Email : </strong>
                {FOOTER_CONTENT.contact.emails.map((email, i) => (
                  <span key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-[#b19777] transition-colors"
                    >
                      {email}
                    </a>
                    {i < FOOTER_CONTENT.contact.emails.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer */}
      <div className="border-t border-white/[0.04] py-[30px] text-center px-4">
        <p className="text-[13px] text-[#888888]">{FOOTER_CONTENT.copyright}</p>
      </div>
    </footer>
  );
}
