


const [tags, setTags] = useState([]);
const [selectedTag, setSelectedTag] = useState("");



useEffect(() => {
  const fetchTags = async () => {
    const token = "your-token-here";
    try {
      const res = await axios.get(
        "https://dev-api.zunoy.com/api/v1/zf/project/322/form/tags",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTags(res.data || []);
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };
  fetchTags();
}, []);



useEffect(() => {
  const fetchList = async () => {
    const token = "your-token-here";
    try {
      const res = await axios.get(
        `https://dev-api.zunoy.com/api/v1/zf/project/322/form/list?page=1&size=10&search=&active=&tags=${selectedTag}&filter=${filter}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLists(res.data || []);
    } catch (error) {
      console.error("Error fetching list:", error);
    }
  };
  fetchList();
}, [filter, selectedTag]);



<select
  className="border border-gray-300 rounded-lg px-4 py-3 w-full md:w-1/5 text-gray-700"
  value={selectedTag}
  onChange={(e) => setSelectedTag(e.target.value)}
>
  <option value="">Select a tag</option>
  {tags.map((tag, index) => (
    <option key={index} value={tag}>
      {tag}
    </option>
  ))}
</select>
