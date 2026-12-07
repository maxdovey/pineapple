---
layout: static
title: Tags
permalink: /tags/
---

{% assign sorted_tags = site.tags | sort %}

<body class="tags">

<!-- <ul>
  {% for tag in sorted_tags %}
    <li>
      <a href="#{{ tag[0] | slugify }}">{{ tag[0] }}</a> ({{ tag[1].size }})
    </li>
  {% endfor %}
</ul>

{% for tag in sorted_tags %}
  <h2 id="{{ tag[0] | slugify }}">{{ tag[0] }}</h2>
  <ul>
    {% for post in tag[1] %}
      <li>
        <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        <span>{{ post.date | date: "%Y-%m-%d" }}</span>
      </li>
    {% endfor %}
  </ul>
{% endfor %} -->


<ul class="projects-list">
{% for tag in sorted_tags %}
    {% for post in tag[1] %}
    <li>
        <a href="{{ post.url }}">
            <div class="img-wrapper">
                <img src="{{ post.project.logo | prepend: site.baseurl }}" />
            </div>
            <span class="h2">{{ post.project.type }}</span>
            <h3>{{ post.project.title }}</h3>
            <h2> {{ post.meta.keywords }}</h2>
        </a>
        <ul class="tag-items">
            {% for tagItem in post.tags %}
                <li><a href="/tags#{{ tagItem }}" class="tag-item__link ucase">{{ tagItem }}</a></li>
            {% endfor %}
        </ul>
    </li>
    {% endfor %}
{% endfor %}
</ul>

<script type="text/javascript">
  const tagName = document.location.hash;
  console.log(tagName);
</script>

<!-- <a href="{{ post.url | relative_url }}">
    <div class="img-wrapper">
        <img src="{{ post.project.logo | prepend: site.baseurl }}" alt="{{ post.project.title }}" />
    </div>
    <span class="h2">{{ post.project.type }}</span>
    <h3>{{ post.project.title }}</h3>
    <h2> {{ post.meta.keywords }}</h2>
</a> -->

</body>