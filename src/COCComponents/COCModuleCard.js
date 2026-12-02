import { Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const COCModuleCard = ({
    module,
    onTagClick,
    tagClassName = 'bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm cursor-pointer hover:bg-gray-200'
}) => {
    const navigate = useNavigate();

    return (
        <article className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="space-y-6">
                <div className="flex-1">
                    <h2
                        className="text-2xl font-semibold text-gray-900 mb-2 cursor-pointer hover:text-green-600"
                        onClick={() => navigate(`/coc/modules/${module.id}`)}
                    >
                        {module.title}
                    </h2>
                    <p className="text-gray-600 mb-3">{module.description}</p>
                    <p className="text-gray-600 mb-3">{"大概时长: " + module.estimatedTime}</p>
                    <p className="text-gray-600 mb-3">{"事件年份: " + module.year}</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {module.tags.map(tag => (
                        <span
                            key={tag}
                            className={tagClassName}
                            onClick={() => onTagClick(tag)}
                        >
                            <Tag size={12} className="inline mr-1" />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
};

export default COCModuleCard;
