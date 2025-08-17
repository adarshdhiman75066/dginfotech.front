import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

export default class Blogs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      blogs: [],
      formData: {
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image_url: "",
        date: ""
      },
      editMode: false
    };
  }

  componentDidMount() {
    this.fetchBlogs();
  }

  fetchBlogs = async () => {
    const response = await fetch("https://host-dginfotech-back.onrender.com/api/blogs");
    const data = await response.json();

    // Convert imageUrl (camelCase from backend) to image_url for form compatibility
    const convertedData = data.map(blog => ({
      ...blog,
      image_url: blog.imageUrl
    }));

    this.setState({ blogs: convertedData });
  };

  handleChange = (e) => {
    this.setState({
      formData: {
        ...this.state.formData,
        [e.target.name]: e.target.value,
      },
    });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { formData, editMode } = this.state;
    const url = editMode
      ? `https://host-dginfotech-back.onrender.com/api/editblog/${formData.slug}`
      : "https://host-dginfotech-back.onrender.com/api/addblog";
    const method = editMode ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    this.setState({
      formData: {
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image_url: "",
        date: ""
      },
      editMode: false,
    });
    this.fetchBlogs();
  };

  handleEdit = (blog) => {
    this.setState({
      formData: { ...blog },
      editMode: true,
    });
  };

  handleDelete = async (slug) => {
    await fetch(`https://host-dginfotech-back.onrender.com/api/deleteblog/${slug}`, {
      method: "DELETE",
    });
    this.fetchBlogs();
  };

  render() {
    const { blogs, formData } = this.state;
    return (
      <div className="wrapper">
        <Header />
        <Sidebar />
        <div className="content-wrapper">
          <section className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1>Blogs</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/dashboard">Dashboard</a>
                    </li>
                    <li className="breadcrumb-item active">Blogs</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          <section className="content">
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-6">
                  <form onSubmit={this.handleSubmit}>
                    <div className="form-group">
                      <label>Title</label>
                      <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={formData.title}
                        onChange={this.handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Slug</label>
                      <input
                        type="text"
                        className="form-control"
                        name="slug"
                        value={formData.slug}
                        onChange={this.handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Excerpt</label>
                      <textarea
                        className="form-control"
                        name="excerpt"
                        value={formData.excerpt}
                        onChange={this.handleChange}
                      ></textarea>
                    </div>
                    <div className="form-group">
                      <label>Content</label>
                      <textarea
                        className="form-control"
                        name="content"
                        value={formData.content}
                        onChange={this.handleChange}
                      ></textarea>
                    </div>
                    <div className="form-group">
                      <label>Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        name="image_url"
                        value={formData.image_url}
                        onChange={this.handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        className="form-control"
                        name="date"
                        value={formData.date}
                        onChange={this.handleChange}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">
                      {this.state.editMode ? "Update Blog" : "Add Blog"}
                    </button>
                  </form>
                </div>

                <div className="col-md-6">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Image</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((blog, index) => (
                        <tr key={index}>
                          <td>{blog.title}</td>
                          <td>{blog.date}</td>
                          <td>
                            <img
                              src={blog.image_url}
                              alt="blog"
                              style={{ width: "60px" }}
                            />
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-warning mr-2"
                              onClick={() => this.handleEdit(blog)}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => this.handleDelete(blog.slug)}
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>
        <Footer />
      </div>
    );
  }
}
