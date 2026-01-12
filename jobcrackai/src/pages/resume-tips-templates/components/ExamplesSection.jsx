import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExamplesSection = ({ searchQuery = '' }) => {
  const [selectedExample, setSelectedExample] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const examplesData = [
    {
      id: 1,
      title: "Software Engineer - Senior Level",
      role: "Senior Software Engineer",
      industry: "Technology",
      experience: "7 years",
      company: "Tech Startup → FAANG",
      highlights: [
        "Led team of 8 developers in microservices architecture migration",
        "Reduced system latency by 40% through optimization initiatives",
        "Implemented CI/CD pipeline reducing deployment time by 60%"
      ],
      keyStrengths: ["Technical Leadership", "System Architecture", "Performance Optimization"],
      preview: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=500&fit=crop",
      effectiveElements: [
        "Quantified technical achievements with specific metrics",
        "Demonstrated progression from individual contributor to team lead",
        "Highlighted relevant technologies and frameworks",
        "Showed impact on business outcomes through technical improvements"
      ],
      salaryRange: "$120K - $180K",
      successRate: "85%"
    },
    {
      id: 2,
      title: "Marketing Manager - Mid-Level",
      role: "Digital Marketing Manager",
      industry: "E-commerce",
      experience: "5 years",
      company: "Startup → Fortune 500",
      highlights: [
        "Increased online revenue by 150% through multi-channel campaigns",
        "Managed $2M annual marketing budget across 5 product lines",
        "Built and led cross-functional team of 12 marketing professionals"
      ],
      keyStrengths: ["Campaign Management", "Data Analytics", "Team Leadership"],
      preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=500&fit=crop",
      effectiveElements: [
        "Strong focus on ROI and revenue impact",
        "Demonstrated budget management capabilities",
        "Showed team building and leadership skills",
        "Included specific campaign performance metrics"
      ],
      salaryRange: "$75K - $110K",
      successRate: "78%"
    },
    {
      id: 3,
      title: "Financial Analyst - Entry Level",
      role: "Junior Financial Analyst",
      industry: "Finance",
      experience: "New Graduate",
      company: "Investment Banking",
      highlights: [
        "Completed comprehensive financial modeling for 15+ client portfolios",
        "Assisted in due diligence process for $50M acquisition deal",
        "Developed automated reporting system saving 10 hours weekly"
      ],
      keyStrengths: ["Financial Modeling", "Data Analysis", "Process Improvement"],
      preview: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=500&fit=crop",
      effectiveElements: [
        "Emphasized relevant coursework and academic projects",
        "Highlighted internship experiences with quantifiable results",
        "Demonstrated technical skills through specific tools and software",
        "Showed initiative in process improvement and automation"
      ],
      salaryRange: "$65K - $85K",
      successRate: "72%"
    },
    {
      id: 4,
      title: "UX Designer - Creative Professional",
      role: "Senior UX Designer",
      industry: "Design",
      experience: "6 years",
      company: "Design Agency → Product Company",
      highlights: [
        "Redesigned mobile app resulting in 45% increase in user engagement",
        "Led design system implementation across 3 product teams",
        "Conducted 100+ user interviews to inform product decisions"
      ],
      keyStrengths: ["User Research", "Design Systems", "Cross-functional Collaboration"],
      preview: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=500&fit=crop",
      effectiveElements: [
        "Portfolio integration with resume content",
        "User-centered metrics and business impact",
        "Demonstrated research and validation methodologies",
        "Showed collaboration with engineering and product teams"
      ],
      salaryRange: "$90K - $130K",
      successRate: "81%"
    },
    {
      id: 5,
      title: "Healthcare Administrator",
      role: "Healthcare Operations Manager",
      industry: "Healthcare",
      experience: "8 years",
      company: "Regional Hospital System",
      highlights: [
        "Improved patient satisfaction scores by 25% through process optimization",
        "Managed operations for 200-bed facility with $15M annual budget",
        "Implemented electronic health records system across 5 departments"
      ],
      keyStrengths: ["Operations Management", "Healthcare Compliance", "Process Improvement"],
      preview: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=500&fit=crop",
      effectiveElements: [
        "Emphasized patient care outcomes and satisfaction metrics",
        "Highlighted regulatory compliance and certification management",
        "Demonstrated budget management and cost reduction initiatives",
        "Showed technology implementation and change management skills"
      ],
      salaryRange: "$85K - $120K",
      successRate: "76%"
    },
    {
      id: 6,
      title: "Sales Representative - High Performer",
      role: "Enterprise Sales Executive",
      industry: "SaaS",
      experience: "4 years",
      company: "B2B Software Company",
      highlights: [
        "Exceeded sales quota by 180% for three consecutive years",
        "Generated $3.2M in new business revenue within first 18 months",
        "Built and maintained relationships with 50+ enterprise clients"
      ],
      keyStrengths: ["Enterprise Sales", "Relationship Building", "Revenue Generation"],
      preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      effectiveElements: [
        "Strong emphasis on quota achievement and revenue numbers",
        "Demonstrated consistent performance over multiple years",
        "Highlighted client relationship management and retention",
        "Showed understanding of complex sales cycles and enterprise needs"
      ],
      salaryRange: "$80K - $150K + Commission",
      successRate: "88%"
    }
  ];

  const industries = ['All', 'Technology', 'E-commerce', 'Finance', 'Design', 'Healthcare', 'SaaS'];

  const filteredExamples = examplesData.filter(example => {
    const matchesSearch = example.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         example.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         example.industry.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedFilter === 'All' || example.industry === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const openExample = (example) => {
    setSelectedExample(example);
  };

  const closeExample = () => {
    setSelectedExample(null);
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            onClick={() => setSelectedFilter(industry)}
            className={`px-3 py-1 text-sm rounded-full border transition-micro ${
              selectedFilter === industry
                ? 'bg-primary text-primary-foreground border-primary'
                : 'border-border hover:bg-muted'
            }`}
          >
            {industry}
          </button>
        ))}
      </div>

      {/* Examples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExamples.map((example) => (
          <div key={example.id} className="bg-card border border-border rounded-lg shadow-card overflow-hidden hover:shadow-md transition-micro group">
            {/* Preview */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={example.preview}
                alt={`${example.role} resume example`}
                className="w-full h-full object-cover group-hover:scale-105 transition-micro"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center justify-between text-white text-xs mb-2">
                  <span className="px-2 py-1 bg-white/20 rounded-full backdrop-blur-sm">
                    {example.industry}
                  </span>
                  <span className="px-2 py-1 bg-success/80 rounded-full backdrop-blur-sm">
                    {example.successRate} success
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-foreground mb-1">
                {example.role}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {example.experience} • {example.company}
              </p>

              {/* Key Highlights */}
              <div className="mb-4">
                <h4 className="text-xs font-medium text-foreground mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {example.highlights.slice(0, 2).map((highlight, index) => (
                    <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                      <Icon name="CheckCircle" size={12} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strengths */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {example.keyStrengths.slice(0, 2).map((strength) => (
                    <span
                      key={strength}
                      className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                    >
                      {strength}
                    </span>
                  ))}
                  {example.keyStrengths.length > 2 && (
                    <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md">
                      +{example.keyStrengths.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* Salary Range */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Icon name="DollarSign" size={12} />
                  <span>{example.salaryRange}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="TrendingUp" size={12} />
                  <span>{example.successRate}</span>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => openExample(example)}
                className="w-full px-3 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-micro hover-scale"
              >
                View Full Example
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredExamples.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FileSearch" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No examples found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or browse all industries
          </p>
        </div>
      )}

      {/* Example Detail Modal */}
      {selectedExample && (
        <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closeExample} />
          <div className="relative bg-card rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {selectedExample.title}
                </h2>
                <p className="text-muted-foreground">
                  {selectedExample.experience} • {selectedExample.company}
                </p>
              </div>
              <button
                onClick={closeExample}
                className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-micro"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Overview */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Overview</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Industry:</span>
                        <span className="text-foreground">{selectedExample.industry}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Experience:</span>
                        <span className="text-foreground">{selectedExample.experience}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Salary Range:</span>
                        <span className="text-foreground">{selectedExample.salaryRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Success Rate:</span>
                        <span className="text-success">{selectedExample.successRate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Key Achievements</h3>
                    <ul className="space-y-2">
                      {selectedExample.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Strengths */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Key Strengths</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExample.keyStrengths.map((strength) => (
                        <span
                          key={strength}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                        >
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Resume Preview */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Resume Preview</h3>
                    <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                      <Image
                        src={selectedExample.preview}
                        alt={`${selectedExample.role} resume preview`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Effective Elements */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">What Makes This Effective</h3>
                    <ul className="space-y-2">
                      {selectedExample.effectiveElements.map((element, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Icon name="Lightbulb" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                          <span>{element}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-micro hover-scale">
                      Download Template
                    </button>
                    <button className="px-4 py-2 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-muted transition-micro hover-scale">
                      Save Example
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamplesSection;