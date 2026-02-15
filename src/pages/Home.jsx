import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-white px-4">
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6 tracking-tight leading-tight">
                    Build a Resume <br />
                    <span className="text-gray-400">That Gets Read.</span>
                </h1>

                <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto font-light">
                    Create a professional, ATS-friendly resume in minutes.
                    Clean, minimal, and designed for impact.
                </p>

                <Link
                    to="/builder"
                    className="inline-flex items-center px-8 py-4 bg-gray-900 text-white rounded-full font-medium text-lg hover:bg-black transition-all duration-200 group"
                >
                    Start Building
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default Home;
