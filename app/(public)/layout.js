import Footer from "@/components/Shared/Footer";
import NavBar from "@/components/Shared/NavBar";
import Providers from "@/components/Shared/Providers";
import { Manrope } from "next/font/google";
import Head from "next/head";
import { Toaster } from "react-hot-toast";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "HR & Staffing",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={manrope.className}>
        <Providers>
          <Toaster />
          <NavBar />
          {children}
          <Footer />
          <Head>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  !function () {
                    var jeeva = window.jeeva = window.jeeva || [];
                    if (jeeva.invoked) return;
                    jeeva.invoked = true;
                    jeeva.methods = ['identify', 'collect'];
                    jeeva.factory = function (method) {
                      return function () {
                        var args = Array.prototype.slice.call(arguments);
                        args.unshift(method);
                        jeeva.push(args);
                        return jeeva;
                      };
                    };
                    for (var i = 0; i < jeeva.methods.length; i++) {
                      var key = jeeva.methods[i];
                      jeeva[key] = jeeva.factory(key);
                    }
                    jeeva.load = function (key) {
                      var script = document.createElement('script');
                      script.type = 'text/javascript';
                      script.async = true;
                      script.src = 'https://r2d2-inbound-js-store-production.s3.us-east-1.amazonaws.com/' + key + '/jeeva.js';
                      var first = document.getElementsByTagName('script')[0];
                      first.parentNode.insertBefore(script, first);
                    };
                    jeeva.SNIPPET_VERSION = '1.0.';
                    jeeva.load('ca9c4a6b-76a1-4655-b480-2f3174fd522e');
                  }();
                `,
              }}
            />
          </Head>
        </Providers>
      </body>
    </html>
  );
}
