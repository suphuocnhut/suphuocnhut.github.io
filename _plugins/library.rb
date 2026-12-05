module DharmaLibrary
  class Generator < Jekyll::Generator
    PER_PAGE = 20
    SHARD_SIZE = 64

    def page(site, url, data, template = "")
      dir = File.dirname(url.delete_prefix("/"))
      name = File.basename(url)
      result = Jekyll::PageWithoutAFile.new(site, site.source, dir, name)
      result.data.merge!(data.merge("permalink" => url.sub(%r{index\.html$}, "")))
      result.content = template
      site.pages << result
    end

    def generate(site)
      sections = site.data.fetch("sections")
      articles = site.collections.fetch("articles").docs
      articles.each do |article|
        data = article.data
        section = data.fetch("section")
        raise "Invalid section in #{article.path}" unless sections.key?(section) && section != "phap-hoc"
        raise "Section/path mismatch: #{article.path}" unless article.url.start_with?("/#{section}/")
        data["skin"] = "story" if section.end_with?("tich-truyen")
      end
      articles = articles.sort_by { |a| [-a.data.fetch("year", 0).to_i, a.data.fetch("title"), a.url] }
      sections.each do |key, section|
        docs = articles.select { |a| a.data["section"] == key || (key == "phap-hoc" && a.data["section"].start_with?("phap-hoc/")) }
        pages = [1, (docs.size.to_f / PER_PAGE).ceil].max
        pages.times do |i|
          path = "/#{key}/" + (i.zero? ? "" : "trang/#{i + 1}/")
          page(site, path + "index.html", section.merge("layout" => "catalog", "section" => key,
            "skin" => (key.end_with?("tich-truyen") ? "story" : ""), "entries" => docs.slice(i * PER_PAGE, PER_PAGE),
            "number" => i + 1, "pages" => pages, "total" => docs.size))
        end
      end
      shards = []
      articles.each_slice(SHARD_SIZE).with_index do |batch, index|
        url = "/search/articles-#{index + 1}.json"
        shards << url
        page(site, url, {"entries" => batch, "layout" => nil}, "{% include search-batch.json %}")
      end
      page(site, "/search-index.json", {"layout" => nil}, {"shards" => shards, "extra" => site.data.fetch("search_extra")}.to_json)
    end
  end
end
