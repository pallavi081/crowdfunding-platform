
const Footer = () => {
    return (
        <footer className="bg-secondary border-t border-gray-700 mt-auto py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-gray-400 text-sm mb-2">
                    &copy; {new Date().getFullYear()} CrowdFund. All rights reserved.
                </p>
                <p className="text-sm">
                    Developed by <a href="https://github.com/pallavi081" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors no-underline">Pallavi</a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
