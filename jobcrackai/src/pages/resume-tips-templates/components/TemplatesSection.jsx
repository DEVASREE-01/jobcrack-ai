import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TemplatesSection = ({ searchQuery = '' }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    industry: 'All',
    experience: 'All',
    style: 'All'
  });
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templatesData = [
    {
      id: 1,
      name: "Modern Professional",
      style: "Modern",
      industry: "Technology",
      experience: "Mid-Level",
      description: "Clean, contemporary design perfect for tech professionals",
      preview: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=500&fit=crop",
      formats: ["PDF", "Word", "Google Docs"],
      features: ["ATS-Friendly", "Color Customizable", "2-Page Layout"],
      downloads: 2847,
      rating: 4.8,
      isPopular: true
    },
    {
      id: 2,
      name: "Classic Executive",
      style: "Classic",
      industry: "Finance",
      experience: "Senior",
      description: "Traditional format ideal for executive and finance roles",
      preview: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=500&fit=crop",
      formats: ["PDF", "Word"],
      features: ["Executive Summary", "Achievement Focus", "Conservative Design"],
      downloads: 1923,
      rating: 4.7,
      isPopular: false
    },
    {
      id: 3,
      name: "Creative Portfolio",
      style: "Creative",
      industry: "Design",
      experience: "All Levels",
      description: "Visually striking template for creative professionals",
      preview: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=500&fit=crop",
      formats: ["PDF", "InDesign", "Figma"],
      features: ["Portfolio Section", "Visual Elements", "Brand Colors"],
      downloads: 1456,
      rating: 4.9,
      isPopular: true
    },
    {
      id: 4,
      name: "ATS Optimized",
      style: "ATS-Friendly",
      industry: "All Industries",
      experience: "All Levels",
      description: "Guaranteed to pass through applicant tracking systems",
      preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      formats: ["PDF", "Word", "Plain Text"],
      features: ["100% ATS Compatible", "Keyword Optimized", "Simple Format"],
      downloads: 3421,
      rating: 4.6,
      isPopular: true
    },
    {
      id: 5,
      name: "Healthcare Professional",
      style: "Professional",
      industry: "Healthcare",
      experience: "All Levels",
      description: "Specialized template for medical and healthcare professionals",
      preview: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=500&fit=crop",
      formats: ["PDF", "Word"],
      features: ["Certification Section", "Clinical Experience", "License Tracking"],
      downloads: 987,
      rating: 4.8,
      isPopular: false
    },
    {
      id: 6,
      name: "Fresh Graduate",
      style: "Modern",
      industry: "All Industries",
      experience: "Entry-Level",
      description: "Perfect for new graduates and entry-level positions",
      preview: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=500&fit=crop",
      formats: ["PDF", "Word", "Google Docs"],
      features: ["Education Focus", "Project Highlights", "Skills Emphasis"],
      downloads: 2156,
      rating: 4.5,
      isPopular: false
    },
    {
      id: 7,
      name: "Sales & Marketing",
      style: "Dynamic",
      industry: "Sales",
      experience: "Mid-Level",
      description: "Results-focused template highlighting achievements and metrics",
      preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=500&fit=crop",
      formats: ["PDF", "Word"],
      features: ["Metrics Dashboard", "Achievement Focus", "Client Testimonials"],
      downloads: 1678,
      rating: 4.7,
      isPopular: false
    },
    {
      id: 8,
      name: "Minimalist Pro",
      style: "Minimalist",
      industry: "All Industries",
      experience: "All Levels",
      description: "Clean, distraction-free design that focuses on content",
      preview: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=500&fit=crop",
      formats: ["PDF", "Word", "Google Docs"],
      features: ["Ultra Clean", "Typography Focus", "White Space"],
      downloads: 2234,
      rating: 4.6,
      isPopular: true
    }
  ];

  const filterOptions = {
    industry: ['All', 'Technology', 'Finance', 'Design', 'Healthcare', 'Sales', 'All Industries'],
    experience: ['All', 'Entry-Level', 'Mid-Level', 'Senior', 'All Levels'],
    style: ['All', 'Modern', 'Classic', 'Creative', 'ATS-Friendly', 'Professional', 'Dynamic', 'Minimalist']
  };

  const filteredTemplates = templatesData.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.industry.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = selectedFilters.industry === 'All' || template.industry === selectedFilters.industry;
    const matchesExperience = selectedFilters.experience === 'All' || template.experience === selectedFilters.experience;
    const matchesStyle = selectedFilters.style === 'All' || template.style === selectedFilters.style;

    return matchesSearch && matchesIndustry && matchesExperience && matchesStyle;
  });

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleDownload = (template) => {
    setSelectedTemplate(template);
    setShowDownloadModal(true);
  };

  const handleFormatDownload = (format) => {
    if (!selectedTemplate) return;
    const title = `${selectedTemplate.name} Resume Template`;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
      <style>body{font-family:Arial,Helvetica,sans-serif;padding:24px;line-height:1.5;color:#111}
      h1{margin:0 0 8px;font-size:22px} h2{font-size:16px;margin:16px 0 8px}
      .muted{color:#555} ul{margin:8px 0 0 18px}</style></head><body>
      <h1>${selectedTemplate.name}</h1>
      <div class="muted">${selectedTemplate.style} • ${selectedTemplate.industry} • ${selectedTemplate.experience}</div>
      <p>${selectedTemplate.description}</p>
      <h2>Features</h2>
      <ul>${selectedTemplate.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <h2>Sample Sections</h2>
      <ul><li>Professional Summary</li><li>Experience</li><li>Education</li><li>Skills</li></ul>
      <p class="muted">Generated by JobCrack.AI</p>
    </body></html>`;

    const download = (blob, filename) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click();
      setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 0);
    };

    const lower = format.toLowerCase();
    if (lower.includes('word') || lower.includes('docs')) {
      // Use HTML-as-.doc for broad compatibility with Word/Docs imports
      const blob = new Blob([html], { type: 'application/msword' });
      download(blob, `${selectedTemplate.name.replace(/\s+/g,'_')}.doc`);
    } else if (lower.includes('text')) {
      const plain = `${selectedTemplate.name}\n${selectedTemplate.style} • ${selectedTemplate.industry} • ${selectedTemplate.experience}\n\n${selectedTemplate.description}\n\nFeatures:\n- ${selectedTemplate.features.join('\n- ')}`;
      const blob = new Blob([plain], { type: 'text/plain;charset=utf-8' });
      download(blob, `${selectedTemplate.name.replace(/\s+/g,'_')}.txt`);
    } else if (lower.includes('pdf')) {
      // Open printable view; user can save as PDF via browser
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(html);
        w.document.close();
        w.focus();
        w.print();
      }
    } else {
      // Fallback to HTML download
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      download(blob, `${selectedTemplate.name.replace(/\s+/g,'_')}.html`);
    }

    // Persist progress: increment templatesDownloaded
    try {
      const key = 'resources_progress';
      const data = JSON.parse(localStorage.getItem(key) || '{}');
      data.templatesDownloaded = (data.templatesDownloaded || 0) + 1;
      data.lastTemplate = selectedTemplate.name;
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}

    setShowDownloadModal(false);
    setSelectedTemplate(null);
  };

  const getStyleColor = (style) => {
    const colors = {
      'Modern': 'text-blue-600 bg-blue-50',
      'Classic': 'text-gray-600 bg-gray-50',
      'Creative': 'text-purple-600 bg-purple-50',
      'ATS-Friendly': 'text-green-600 bg-green-50',
      'Professional': 'text-indigo-600 bg-indigo-50',
      'Dynamic': 'text-orange-600 bg-orange-50',
      'Minimalist': 'text-teal-600 bg-teal-50'
    };
    return colors[style] || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-3">Filter Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(filterOptions).map(([filterType, options]) => (
            <div key={filterType}>
              <label className="block text-xs font-medium text-muted-foreground mb-2 capitalize">
                {filterType}
              </label>
              <select
                value={selectedFilters[filterType]}
                onChange={(e) => handleFilterChange(filterType, e.target.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="bg-card border border-border rounded-lg shadow-card overflow-hidden hover:shadow-md transition-micro group">
            {/* Preview Image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={template.preview}
                alt={`${template.name} resume template preview`}
                className="w-full h-full object-cover group-hover:scale-105 transition-micro"
              />
              {template.isPopular && (
                <div className="absolute top-3 left-3 px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                  Popular
                </div>
              )}
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/70 text-white text-xs rounded-full">
                <Icon name="Star" size={12} className="fill-current" />
                <span>{template.rating}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStyleColor(template.style)}`}>
                  {template.style}
                </span>
                <span className="text-xs text-muted-foreground">
                  {template.experience}
                </span>
              </div>

              <h3 className="font-semibold text-foreground mb-2">
                {template.name}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {template.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-1 mb-3">
                {template.features.slice(0, 2).map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
                  >
                    {feature}
                  </span>
                ))}
                {template.features.length > 2 && (
                  <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md">
                    +{template.features.length - 2} more
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Icon name="Download" size={12} />
                  <span>{template.downloads.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="FileText" size={12} />
                  <span>{template.formats.length} formats</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(template)}
                  className="flex-1 px-3 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-micro hover-scale"
                >
                  Download
                </button>
                <button className="px-3 py-2 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-muted transition-micro hover-scale">
                  Preview
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FileX" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No templates found</h3>
          <p className="text-muted-foreground">
            Try adjusting your filters or search terms
          </p>
        </div>
      )}

      {/* Download Modal */}
      {showDownloadModal && selectedTemplate && (
        <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowDownloadModal(false)} />
          <div className="relative bg-card rounded-lg shadow-modal max-w-md w-full animate-scale-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  Download {selectedTemplate.name}
                </h3>
                <button
                  onClick={() => setShowDownloadModal(false)}
                  className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-micro"
                >
                  <Icon name="X" size={18} />
                </button>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                Choose your preferred format to download this template:
              </p>

              <div className="space-y-2">
                {selectedTemplate.formats.map((format) => (
                  <button
                    key={format}
                    onClick={() => handleFormatDownload(format)}
                    className="w-full flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                  >
                    <div className="flex items-center gap-3">
                      <Icon name="FileText" size={18} className="text-primary" />
                      <span className="font-medium text-foreground">{format}</span>
                    </div>
                    <Icon name="Download" size={16} className="text-muted-foreground" />
                  </button>
                ))}
              </div>

              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <Icon name="Info" size={12} className="inline mr-1" />
                  Templates are free to download and customize for personal use.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesSection;