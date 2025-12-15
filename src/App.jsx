import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newGroup, setNewGroup] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('active');
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [groups, setGroups] = useState([]);
  
  // 1. Add new task
  const addTask = () => {
    if (newTask.trim() === '') return;
    
    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      group: selectedGroup === 'all' ? groups[0] : selectedGroup
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask();
  };
  
  // 2. Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  
  // 3. Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };
  
  // 4. Add new group
  const addGroup = () => {
    if (newGroup.trim() === '' || groups.includes(newGroup)) return;
    setGroups([...groups, newGroup]);
    setNewGroup('');
  };
  
  // 5. Delete group
  const deleteGroup = (groupName) => {
   if (groupName === 'Personal' || groupName === 'Work' || groupName === 'Study' || groupName === 'Health') {
      alert('Default groups cannot be deleted');
      return;
    }
    // Remove the group
    setGroups(groups.filter(g => g !== groupName));
    
    // Move tasks from deleted group to Personal
    setTasks(tasks.map(task => 
      task.group === groupName ? { ...task, group: 'Personal' } : task
    ));
    
    // If deleted group was selected, switch to All
    if (selectedGroup === groupName) {
      setSelectedGroup('all');
    }
  };
  
  // 6. Filter tasks
  const filteredTasks = tasks.filter(task => {
    // Filter by tab
    if (activeTab === 'active' && task.completed) return false;
    if (activeTab === 'completed' && !task.completed) return false;
    
    // Filter by group
    if (selectedGroup !== 'all' && task.group !== selectedGroup) return false;
    
    // Filter by search
    if (searchTerm && !task.text.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  });
  
  // Count tasks
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;
  
  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Groups</h2>
        </div>
        
        <div className="nav-section">
          <ul>
            <li 
              className={`nav-item ${selectedGroup === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedGroup('all')}
            >
              <span>All Tasks</span>
            </li>
            {groups.map(group => (
              <li 
                key={group}
                className={`nav-item ${selectedGroup === group ? 'active' : ''}`}
                onClick={() => setSelectedGroup(group)}
              >
                <span>{group}</span>
                {!['Personal', 'Work', 'Study', 'Health'].includes(group) && (
                  <button 
                    className="delete-group-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteGroup(group);
                    }}
                    title="Delete group"
                  >
                    ×
                  </button>
                )}
              </li>
            ))}
          </ul>
          
          {/* Add New Group */}
          <div className="add-group">
            <input
              type="text"
              value={newGroup}
              onChange={(e) => setNewGroup(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addGroup()}
              placeholder="New Group"
              className="group-input"
            />
            <button onClick={addGroup} className="add-group-btn">+</button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="todo-container">
          {/* Header */}
          <div className="todo-header">
            <h1>To-Do List</h1>
          
          </div>

          {/* Search Bar */}
          <div className="search-section">
            <div className="search-wrapper">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tasks..."
                className="search-input"
              />
            </div>
          </div>

          {/* Add Task Section */}
          <div className="add-task">
            <div className="input-wrapper">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a new task..."
                className="task-input"
              />
              <button onClick={addTask} className="add-btn">
                <span className="plus-icon">+</span> Add Task
              </button>
            </div>
          </div>

          {/* Task Tabs */}
          <div className="task-tabs">
            <button 
              className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              Active Tasks
            </button>
            <button 
              className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveTab('completed')}
            >
              Completed
            </button>
          </div>

          {/* Task List */}
          <div className="task-list-container">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No tasks yet</h3>
              
              </div>
            ) : (
              <div className="task-list">
                {filteredTasks.map(task => (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <div className="task-left">
                      <button 
                        className={`check-btn ${task.completed ? 'checked' : ''}`}
                        onClick={() => toggleTask(task.id)}
                      >
                        {task.completed && '✓'}
                      </button>
                      <span className="task-text">{task.text}</span>
                    </div>
                    <button 
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;