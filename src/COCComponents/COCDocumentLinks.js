import { Download, ExternalLink } from 'lucide-react';

const COCDocumentLinks = ({
    pdfUrl,
    googleDocUrl,
    className = 'flex flex-wrap gap-2 ml-4 mb-2'
}) => (
    <div className={className}>
        <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-md hover:bg-blue-200 transition-colors"
        >
            <ExternalLink size={16} />
            <span>View PDF</span>
        </a>
        <a
            href={pdfUrl}
            download
            className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-2 rounded-md hover:bg-green-200 transition-colors"
        >
            <Download size={16} />
            <span>Download</span>
        </a>
        {googleDocUrl && (
            <a
                href={googleDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 bg-yellow-100 text-yellow-700 px-3 py-2 rounded-md hover:bg-yellow-200 transition-colors"
            >
                <ExternalLink size={16} />
                <span>Google Doc</span>
            </a>
        )}
    </div>
);

export default COCDocumentLinks;
