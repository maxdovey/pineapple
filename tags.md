---
layout: static
title: Tags
permalink: /tags/
---

{% assign sorted_tags = site.tags | sort %}

<body class="tags">

<p class="tag-wrapper hidden">Tag: <span class="tag-name capital-case"></span></p>

<ul class="projects-list">
{% for tag in sorted_tags %}
    {% for post in tag[1] %}
    <li id="_{{ post.id }}" class="hidden">
        <a href="{{ post.url }}">
            <div class="img-wrapper">
                <img src="{{ post.project.logo | prepend: site.baseurl }}" />
            </div>
            <span class="h2">{{ post.project.type }}</span>
            <h3>{{ post.project.title }}</h3>
            <h2>{{ post.meta.keywords }}</h2>
        </a>
        <ul class="tag-items">
        {% for tagItem in post.tags %}
            <li><a href="/tags#{{ tagItem | downcase }}" class="tag-item__link capital-case">{{ tagItem }}</a></li>
        {% endfor %}
        </ul>
        <ul class="year-items">
        {% for yearItem in post.agency.years %}
            <li><a href="/years#{{ yearItem }}" class="year-item__link">{{ yearItem }}</a></li>
        {% endfor %}
        </ul>
    </li>
    {% endfor %}
{% endfor %}
</ul>

  <script type="module" src="{{ '/assets/scripts/tags.js' | prepend: site.baseurl }}"></script>
</body>