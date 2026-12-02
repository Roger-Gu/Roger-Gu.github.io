import { Tag } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { rulesCOC, getRuleById } from './data/COC_rules';
import { COC_worlds } from './data/COC_worlds';
import { COC_modules, getLastCOCModulesByAuthor, getCOCModulesById, getCOCModulesByTag, getCOCModulesByAuthor } from './data/COC_items';
import COCDocumentLinks from './COCComponents/COCDocumentLinks';
import COCModuleCard from './COCComponents/COCModuleCard';
import COCRuleCard from './COCComponents/COCRuleCard';
import COCWorldCard from './COCComponents/COCWorldCard';

export const COCPage = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Call of Cthulhu!!!</h1>
                <p className="text-gray-600">一起堕入深渊；一起拥抱疯狂；一起掉SAN吧！！！</p>
            </div>
            <div className="text-center">
                <h2 className="text-gray-700">以下是一些COC的规则</h2>
            </div>
            <div className="grid gap-6">
                {rulesCOC.map(rule => (
                    <COCRuleCard
                        key={rule.id}
                        rule={rule}
                        onTitleClick={() => navigate(`/coc/rules/${rule.id}`)}
                    />
                ))}
            </div>

            <div className="text-center">
                <h2 className="text-gray-700">我们的COC故事分处于两个世界观之中</h2>
            </div>

            <div className="grid gap-6">
                {COC_worlds.map(world => (
                    <COCWorldCard
                        key={world.id}
                        world={world}
                        onTitleClick={() => navigate(`/coc/worlds/${world.id}`)}
                    />
                ))}
            </div>

            <div className="text-center">
                <h2 className="text-gray-700">以下是一些秀林生的原创模组</h2>
            </div>

            <div className="grid gap-6">
                {getLastCOCModulesByAuthor('秀林生', 2).map(module => (
                    <COCModuleCard
                        key={module.id}
                        module={module}
                        onTagClick={tag => navigate('/coc/modules?tag=' + tag)}
                    />
                ))}
            </div>

            <div className="text-center">
                <h2 className="text-gray-700">以下是一些剑鱼的原创模组</h2>
            </div>

            <div className="grid gap-6">
                {getLastCOCModulesByAuthor('剑鱼', 2).map(module => (
                    <COCModuleCard
                        key={module.id}
                        module={module}
                        onTagClick={tag => navigate('/coc/modules?tag=' + tag)}
                    />
                ))}
            </div>

            <button
                onClick={() => {
                    navigate(`/coc/modules`);
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
                → 更多模组
            </button>
        </div>
    );
};

export const COCRuleDetail = () => {
    const { ruleId } = useParams();
    const navigate = useNavigate();
    const rule = getRuleById(ruleId);

    if (!rule) {
        return <div>Rule not found</div>;
    }

    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={() => navigate('/coc')}
                className="mb-6 text-green-600 hover:text-green-800 font-medium"
            >
                ← 返回COC主界面
            </button>

            <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex flex-wrap justify-between items-start mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{rule.title}</h1>
                        <p className="text-gray-600 mb-4">{rule.description}</p>
                    </div>
                    <COCDocumentLinks pdfUrl={rule.pdfUrl} />
                </div>
            </div>
        </div>
    );
};

export const COCWorldDetail = () => {
    const { worldId } = useParams();
    const navigate = useNavigate();
    const world = COC_worlds.find(w => w.id === parseInt(worldId));

    if (!world) {
        return <div>World not found</div>;
    }

    const displayModules = getCOCModulesByTag(world.title);

    return (
        <div className="space-y-8">
            <button
                onClick={() => navigate('/coc')}
                className="mb-6 text-green-600 hover:text-green-800 font-medium"
            >
                ← 返回COC主界面
            </button>

            <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex flex-wrap justify-between items-start mb-6">
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{world.title}</h1>
                        <p className="text-gray-600 mb-4">{world.description}</p>
                    </div>
                    <COCDocumentLinks
                        pdfUrl={world.pdfUrl}
                        googleDocUrl={world.googleDocUrl}
                        className="flex flex-wrap space-x-2 ml-4"
                    />
                </div>
            </div>
            <div className="text-center">
                <h2 className="text-gray-700">以下是{world.title}的模组列表</h2>
            </div>
            <div className="space-y-6">
                {displayModules.map(module => (
                    <COCModuleCard
                        key={module.id}
                        module={module}
                        tagClassName="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200"
                        onTagClick={tag => {
                            navigate('/coc/modules?tag=' + tag);
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export const COCModulePage = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedTag = searchParams.get("tag") || null;
    const selectedAuthor = searchParams.get("author") || null;

    const displayModules = selectedAuthor
        ? getCOCModulesByAuthor(selectedAuthor)
        : selectedTag
            ? getCOCModulesByTag(selectedTag)
            : COC_modules;

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {selectedAuthor
                        ? `Modules by "${selectedAuthor}"`
                        : selectedTag
                            ? `Modules tagged "${selectedTag}"`
                            : 'Modules'}
                </h1>
                <p className="text-gray-600">
                    {selectedAuthor ? `${selectedAuthor}原创系列` : '秀林生原创系列'}
                </p>

                {selectedTag || selectedAuthor ?
                    (
                        <button
                            onClick={() => {
                                setSearchParams({});
                            }}
                            className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
                        >
                            ← 返回全部COC模组
                        </button>
                    ) :
                    (<button
                        onClick={() => navigate('/coc')}
                        className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
                    >
                        ← 返回COC主界面
                    </button>
                    )
                }

            </div>

            <div className="space-y-6">
                {displayModules.map(module => (
                    <COCModuleCard
                        key={module.id}
                        module={module}
                        onTagClick={tag => {
                            setSearchParams({ tag });
                            window.scrollTo(0, 0);
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export const COCModuleDetail = () => {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const module = getCOCModulesById(moduleId);

    if (!module) {
        return <div>Module not found. 模组未找到。</div>;
    }

    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={() => {
                    navigate('/coc/modules');
                }}
                className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
            >
                ← 返回全部COC模组
            </button>

            <article className="bg-white p-8 rounded-lg shadow-sm border">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{module.title}</h1>
                <p className="text-right text-gray-600 mb-4">
                    {module.authors.map((author, index) => (
                        <span key={`${author}-${index}`}>
                            {index > 0 && '、'}
                            <Link
                                to={`/coc/modules?author=${encodeURIComponent(author)}`}
                                className="text-gray-600 hover:text-blue-600"
                            >
                                {author}
                            </Link>
                        </span>
                    ))}
                </p>
                <p className="text-gray-600 mb-6">{module.description}</p>
                <p className="text-gray-600 mb-3">{"大概时长: " + module.estimatedTime}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {module.tags.map(tag => (
                        <span
                            key={tag}
                            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200"
                            onClick={() => {
                                navigate('/coc/modules?tag=' + tag);
                            }}
                        >
                            <Tag size={12} className="inline mr-1" />
                            {tag}
                        </span>
                    ))}
                </div>

                <p className="text-gray-600 mb-6 italic"
                    dangerouslySetInnerHTML={{ __html: module.authorWords.replace(/\n/g, '<br>') }}
                />
                <p className="text-gray-600 mb-6"
                    dangerouslySetInnerHTML={{ __html: module.background.replace(/\n/g, '<br>') }}
                />
                <h2 className="text-gray-600 mb-2">车卡要求</h2>
                <ul className="list-disc pl-6 mb-6">
                    <li className="text-gray-600">{"九围: " + module.requirements.build}</li>
                    <li className="text-gray-600">{"武器要求: " + module.requirements.weapon}</li>
                    {module.requirements.special && module.requirements.special.map(item => (
                        <li key={item} className="text-gray-600" dangerouslySetInnerHTML={{ __html: item }} />
                    ))}
                </ul>

            </article>
        </div>
    );
};
