import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TipsSection = ({ searchQuery = '' }) => {
  const [expandedTip, setExpandedTip] = useState(null);
  const [bookmarkedTips, setBookmarkedTips] = useState(new Set());

  const tipsData = [
    {
      id: 1,
      title: "Resume Writing Fundamentals",
      category: "Basics",
      readTime: "5 min",
      difficulty: "Beginner",
      description: "Master the essential elements of effective resume writing",
      content: `A well-structured resume is your first impression with potential employers. Start with a compelling professional summary that highlights your key achievements and career objectives.\n\nEnsure your contact information is current and professional. Use a clean, readable font like Arial or Calibri in 10-12pt size. Maintain consistent formatting throughout with proper spacing and alignment.\n\nOrganize sections logically: Contact Info, Professional Summary, Work Experience, Education, Skills, and Additional Sections. Use bullet points to describe achievements with quantifiable results whenever possible.\n\nKeep your resume to 1-2 pages maximum. Tailor content to match job requirements and use industry-relevant keywords for ATS optimization.`,
      tags: ["fundamentals", "structure", "formatting"]
    },
    {
      id: 2,
      title: "ATS-Friendly Resume Optimization",
      category: "Technical",
      readTime: "8 min",
      difficulty: "Intermediate",
      description: "Optimize your resume to pass Applicant Tracking Systems",
      content: `Applicant Tracking Systems (ATS) scan resumes before human recruiters see them. Understanding ATS requirements is crucial for job search success.\n\nUse standard section headings like 'Work Experience', 'Education', and 'Skills'. Avoid creative headers that ATS might not recognize. Include relevant keywords from job descriptions naturally throughout your resume.\n\nChoose simple, clean formatting without tables, text boxes, or graphics that can confuse ATS software. Use standard fonts and avoid fancy formatting elements.\n\nSave your resume as both PDF and Word formats. Some ATS prefer Word documents for better text parsing. Always include a plain text version for online applications.\n\nTest your resume through free ATS checkers before submitting applications.`,
      tags: ["ats", "optimization", "keywords", "formatting"]
    },
    {
      id: 3,
      title: "Industry-Specific Resume Tips",
      category: "Industry",
      readTime: "12 min",
      difficulty: "Advanced",
      description: "Tailor your resume for specific industries and roles",
      content: `Different industries have unique expectations for resume content and format. Technology roles emphasize technical skills, certifications, and project portfolios. Include programming languages, frameworks, and tools prominently.\n\nFor healthcare positions, highlight certifications, licenses, and clinical experience. Education and continuing education are particularly important in this field.\n\nCreative industries value portfolios and visual presentation. Include links to online portfolios and consider more creative formatting while maintaining professionalism.\n\nFinance and consulting roles focus on quantifiable achievements, analytical skills, and educational credentials. Emphasize metrics, cost savings, and process improvements.\n\nSales positions should highlight revenue generation, client acquisition, and relationship management skills with specific numbers and percentages.`,
      tags: ["industry", "customization", "specialization"]
    },
    {
      id: 4,
      title: "Common Resume Mistakes to Avoid",
      category: "Mistakes",
      readTime: "6 min",
      difficulty: "Beginner",
      description: "Learn about frequent resume errors that hurt your chances",
      content: `Avoid these critical resume mistakes that can eliminate you from consideration:\n\nTypos and grammatical errors show lack of attention to detail. Always proofread multiple times and use spell-check tools. Have others review your resume before submitting.\n\nUsing an unprofessional email address creates a poor first impression. Create a professional email using your name for job applications.\n\nIncluding irrelevant information wastes valuable space. Focus on experiences and skills relevant to the target position.\n\nUsing passive language weakens your impact. Start bullet points with strong action verbs like 'achieved', 'implemented', 'led', and 'optimized'.\n\nListing job duties instead of achievements misses opportunities to showcase your value. Focus on what you accomplished, not just what you did.\n\nUsing the same resume for every application reduces your chances. Customize your resume for each position and company.`,
      tags: ["mistakes", "errors", "improvement"]
    },
    {
      id: 5,
      title: "Quantifying Your Achievements",
      category: "Content",
      readTime: "7 min",
      difficulty: "Intermediate",
      description: "Transform job duties into compelling achievements with metrics",
      content: `Numbers and metrics make your resume stand out by providing concrete evidence of your impact. Employers want to see measurable results that demonstrate your value.\n\nInstead of 'Managed social media accounts', write 'Increased social media engagement by 45% across 5 platforms, growing follower base from 10K to 25K in 6 months'.\n\nReplace 'Responsible for customer service' with 'Maintained 98% customer satisfaction rating while handling 50+ inquiries daily, reducing response time by 30%'.\n\nQuantify whenever possible: percentages, dollar amounts, time saved, people managed, projects completed, or processes improved.\n\nIf exact numbers aren't available, use ranges or estimates. 'Approximately', 'Over', 'Up to' can help when precise figures aren't known.\n\nFocus on results that matter to employers: revenue growth, cost reduction, efficiency improvements, customer satisfaction, and team performance.`,
      tags: ["metrics", "achievements", "quantification"]
    },
    {
      id: 6,
      title: "Professional Summary Writing",
      category: "Content",
      readTime: "9 min",
      difficulty: "Intermediate",
      description: "Craft compelling professional summaries that grab attention",
      content: `Your professional summary is prime real estate on your resume. This 3-4 line section should immediately communicate your value proposition to employers.\n\nStart with your professional title and years of experience. Follow with your key strengths and most relevant achievements. End with what you're seeking or can offer.\n\nExample: 'Results-driven Marketing Manager with 7+ years of experience in digital marketing and brand development. Proven track record of increasing online engagement by 200% and driving $2M in revenue growth. Seeking to leverage data-driven marketing expertise to accelerate growth at an innovative tech company.'\n\nAvoid generic phrases like 'hard-working' or 'team player'. Instead, use specific skills and achievements that differentiate you from other candidates.\n\nTailor your summary for each application, emphasizing the qualifications most relevant to the specific role and company.\n\nKeep it concise but impactful. Every word should add value and move your candidacy forward.`,
      tags: ["summary", "branding", "positioning"]
    }
  ];

  const filteredTips = tipsData.filter(tip =>
    tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleExpanded = (tipId) => {
    const willExpand = expandedTip !== tipId;
    setExpandedTip(willExpand ? tipId : null);
    if (willExpand) {
      try {
        const key = 'resources_progress';
        const data = JSON.parse(localStorage.getItem(key) || '{}');
        const set = new Set(data.articlesReadSet || []);
        if (!set.has(tipId)) {
          set.add(tipId);
          data.articlesReadSet = Array.from(set);
          data.articlesRead = set.size;
          localStorage.setItem(key, JSON.stringify(data));
        }
      } catch {}
    }
  };

  const toggleBookmark = (tipId) => {
    const newBookmarks = new Set(bookmarkedTips);
    if (newBookmarks.has(tipId)) {
      newBookmarks.delete(tipId);
    } else {
      newBookmarks.add(tipId);
    }
    setBookmarkedTips(newBookmarks);
    try {
      const key = 'resources_progress';
      const data = JSON.parse(localStorage.getItem(key) || '{}');
      data.bookmarkedItems = newBookmarks.size;
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Basics': 'text-blue-600 bg-blue-50',
      'Technical': 'text-purple-600 bg-purple-50',
      'Industry': 'text-green-600 bg-green-50',
      'Mistakes': 'text-red-600 bg-red-50',
      'Content': 'text-orange-600 bg-orange-50'
    };
    return colors[category] || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Basics', 'Technical', 'Industry', 'Mistakes', 'Content'].map((category) => (
          <button
            key={category}
            className="px-3 py-1 text-sm rounded-full border border-border hover:bg-muted transition-micro"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Tips List */}
      <div className="space-y-4">
        {filteredTips.map((tip) => (
          <div key={tip.id} className="bg-card border border-border rounded-lg shadow-card">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(tip.category)}`}>
                      {tip.category}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(tip.difficulty)}`}>
                      {tip.difficulty}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {tip.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Icon name="Clock" size={14} />
                      <span>{tip.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Tag" size={14} />
                      <span>{tip.tags.length} tags</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => toggleBookmark(tip.id)}
                    className={`p-2 rounded-lg transition-micro hover-scale ${
                      bookmarkedTips.has(tip.id)
                        ? 'text-warning bg-warning/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={bookmarkedTips.has(tip.id) ? 'Bookmark' : 'BookmarkPlus'} size={18} />
                  </button>
                  <button
                    onClick={() => toggleExpanded(tip.id)}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-micro hover-scale"
                  >
                    <Icon 
                      name={expandedTip === tip.id ? 'ChevronUp' : 'ChevronDown'} 
                      size={18} 
                    />
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedTip === tip.id && (
                <div className="border-t border-border pt-4 animate-fade-in">
                  <div className="prose prose-sm max-w-none text-foreground">
                    {tip.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 text-sm leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                    {tip.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 px-3 py-1 text-sm text-muted-foreground hover:text-foreground transition-micro">
                        <Icon name="Share2" size={14} />
                        Share
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1 text-sm text-muted-foreground hover:text-foreground transition-micro">
                        <Icon name="Download" size={14} />
                        Save as PDF
                      </button>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Last updated: Jan 2025
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredTips.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No tips found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or browse all categories
          </p>
        </div>
      )}
    </div>
  );
};

export default TipsSection;