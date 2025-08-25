import Header from "./Header";
import Accordion from "./Accordion";
import Footer from "./Footer";

function GoogleSitesSection() {
  return (
    <section className="bg-white min-h-screen flex flex-col">
      {/* Header */}

      <Header />

      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 py-5">
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between">
          {/* Text Section */}
          <div className="lg:w-1/2 w-full px-4 sm:px-0 mt-10 lg:mt-0">
            <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
              <img
                src="https://www.gstatic.com/images/branding/product/1x/sites_2020q4_48dp.png"
                alt="Google Sites Logo"
                className="h-10"
              />
              <h2 className="text-3xl font-semibold text-gray-800">
                Google Sites
              </h2>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight text-center lg:text-left mb-6">
              Effortlessly create impactful team sites
            </h1>
            <p className="text-lg text-gray-600 text-center lg:text-left max-w-xl mb-8">
              Collaboratively create engaging, high-quality sites for your team,
              project, or event. They look great on all screens — from desktop
              to smartphone — all without learning design or programming.
            </p>
            <div className="flex justify-center lg:justify-start">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 mb-10 rounded-lg transition duration-300">
                Start Free Trial
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center mb-10 lg:mb-0">
            <img
              src="/google-sites-ui.png"
              alt="Google Sites UI"
              className="max-w-full rounded-xl "
            />
          </div>
        </div>
      </div>

      {/* Section - 1 */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between py-16">
        <div className="lg:w-1/2 w-full px-4 sm:px-0 mb-12 lg:mb-0">
          <h2 className="text-4xl font-semibold text-gray-900 mb-6 leading-tight text-center lg:text-left">
            Create a site – no programming or design skills needed
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-lg text-center lg:text-left">
            Sites makes it simple to exhibit your team's work, with easy access
            to all your content from Google Workspace — whether it's a{" "}
            <a href="/drive" className="text-blue-600 hover:underline">
              Drive
            </a>{" "}
            folder,{" "}
            <a href="/doc" className="text-blue-600 hover:underline">
              Doc
            </a>{" "}
            or even shared{" "}
            <a href="/calendar" className="text-blue-600 hover:underline">
              Calendar
            </a>
            .
          </p>
        </div>
        <div className="lg:w-1/2 w-full relative flex justify-center">
          <img
            src="/google-create-site-ui.png"
            alt="Google Sites Create Page"
            className="rounded-xl max-w-full"
          />
        </div>
      </div>

      {/* Section - 2 */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 flex flex-col-reverse lg:flex-row items-center justify-between py-1">
        <div className="lg:w-1/2 w-full flex justify-center mb-10 lg:mb-0">
          <img
            src="/responsive-devices.png"
            alt="Responsive Devices"
            className="max-w-full rounded-xl "
          />
        </div>
        <div className="lg:w-1/2 w-full px-4 sm:px-0">
          <h2 className="text-4xl font-semibold text-gray-900 mb-4 text-center lg:text-left">
            Your content automatically looks its best across devices
          </h2>
          <p className="text-lg text-gray-600 text-center lg:text-left max-w-xl">
            Carefully created themes help make your content stand out. Sites
            intelligently optimizes your work so that it looks great on desktop,
            tablet, and mobile.
          </p>
        </div>
      </div>

      {/* Section - 3 */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-16 text-center">
          <h2 className="text-5xl font-semibold text-gray-900 mb-4 max-w-xl mx-auto">
            Build secure and reliable sites without IT support
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
            Control access and sharing permissions while ensuring that your site
            scales to handle high traffic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <img
                src="/maintain-version-control.png"
                alt="Maintain version control"
                className="mx-auto mb-9 rounded-lg shadow-lg border border-gray-300"
              />
              <h3 className="text-2xl font-semibold mb-3">
                Maintain version control
              </h3>
              <p className="text-gray-600 text-lg">
                Choose who can edit content, ensuring that it remains a reliable
                source of truth for your team.
              </p>
            </div>
            <div>
              <img
                src="/manage-permissions.png"
                alt="Manage permissions"
                className="mx-auto mb-9 rounded-lg shadow-lg border border-gray-300"
              />
              <h3 className="text-2xl font-semibold mb-3">
                Easily manage permissions
              </h3>
              <p className="text-gray-600 text-lg">
                Manage sharing permissions and ownership in Sites with a few
                clicks, just like they would in Docs.
              </p>
            </div>
            <div>
              <img
                src="/built-for-scale.png"
                alt="Built for scale"
                className="mx-auto mb-9 rounded-lg shadow-lg border border-gray-300"
              />
              <h3 className="text-2xl font-semibold mb-3">Built for scale</h3>
              <p className="text-gray-600 text-lg">
                Sites easily scales to support a large number of simultaneous
                users without impacting performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto text-center px-4">
          <img
            src="/los-angles.png"
            alt="City of Los Angeles Seal"
            className="h-20 mx-auto mb-8"
          />
          <p className="text-xl md:text-3xl font-semibold text-gray-800 leading-relaxed">
            “City departments ranging from human resources to emergency planning
            have created robust, terrific-looking sites using Sites that didn’t
            require IT involvement.”
          </p>
          <p className="mt-6 text-lg font-semibold text-gray-900">
            Ted Ross, <span className="font-normal">City of Los Angeles</span>
          </p>
        </div>
      </div>

      {/* FAQ Accordion Section */}

      <Accordion />

      {/* Start Today Section */}
      <div className="bg-white py-16 text-center">
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">
          Start today – it's easy.
        </h2>
        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
          If you need help, there's 24/7 email, chat and phone support from a
          real person.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition">
          Start Free Trial
        </button>
      </div>

      {/* Footer */}

      <Footer />
    </section>
  );
}

export default GoogleSitesSection;
