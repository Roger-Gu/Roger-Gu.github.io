import COCDocumentLinks from './COCDocumentLinks';

const COCRuleCard = ({ rule, onTitleClick }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex flex-wrap justify-between items-center mb-4">
            <div className="flex-1">
                <h2
                    className="text-2xl font-semibold text-gray-900 mb-2 cursor-pointer hover:text-green-600"
                    onClick={onTitleClick}
                >
                    {rule.title}
                </h2>
                <p className="text-gray-600 mb-3">{rule.description}</p>
            </div>
            <COCDocumentLinks pdfUrl={rule.pdfUrl} />
        </div>
    </div>
);

export default COCRuleCard;
