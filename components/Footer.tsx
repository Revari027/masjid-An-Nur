"use client";

import {
  Footer,
  FooterBrand,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
} from "flowbite-react";
import { BsFacebook, BsInstagram } from "react-icons/bs";

export default function FooterComponent() {
  return (
    <Footer container className="!bg-white !text-black">
      <div className="w-full max-w-screen-xl mx-auto p-4 sm:py-6 lg:py-8">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="!text-black">
            <a href="#" className="flex items-center space-x-3">
              <img
                src="/assets/Logo_DMI.png"
                className="h-8"
                alt="DKM Masjid An-Nur Logo"
              />
              <span className="self-center text-2xl font-semibold whitespace-nowrap text-black">
                DKM Masjid An-Nur
              </span>
            </a>
          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold !text-black uppercase">
              Kontak
            </h2>
            <FooterLinkGroup col>
              <FooterLink
                href="https://www.instagram.com/majelismasjid_annur/"
                className="!text-black"
              >
                DKM Masjid An-Nur
              </FooterLink>
              <FooterLink
                href="https://www.instagram.com/majelismasjid_annur/"
                className="!text-black"
              >
                Remaja Masjid An-Nur
              </FooterLink>
            </FooterLinkGroup>
          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold !text-black uppercase">
              Follow us
            </h2>
            <FooterLinkGroup col>
              <FooterLink
                href="https://www.instagram.com/majelismasjid_annur/"
                className="!text-black"
              >
                Instagram
              </FooterLink>
              <FooterLink
                href="https://www.facebook.com/"
                className="!text-black"
              >
                Facebook
              </FooterLink>
            </FooterLinkGroup>
          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold !text-black uppercase">
              Legal
            </h2>
            <FooterLinkGroup col>
              <FooterLink href="#" className="!text-black">
                Privacy Policy
              </FooterLink>
              <FooterLink href="#" className="!text-black">
                Terms & Conditions
              </FooterLink>
            </FooterLinkGroup>
          </div>
        </div>
        <FooterDivider className="!border-gray-300" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm !text-black sm:text-center">
            © 2025{" "}
            <a href="#" className="hover:underline !text-black">
              DKM Masjid An-Nur
            </a>
            . All Rights Reserved.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0 space-x-6">
            <FooterIcon href="#" icon={BsFacebook} />
            <FooterIcon
              href="https://www.instagram.com/majelismasjid_annur/"
              icon={BsInstagram}
            />
          </div>
        </div>
      </div>
    </Footer>
  );
}
