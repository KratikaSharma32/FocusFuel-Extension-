// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

// const COLORS = ['#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

// const ProductivityDashboard = () => {
//   const [logs, setLogs] = useState([]);

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/logs')
//       .then((res) => setLogs(res.data))
//       .catch((err) => console.error('Error fetching logs:', err));
//   }, []);

//   const aggregateData = () => {
//     const siteTime = {};
//     logs.forEach(log => {
//       siteTime[log.site] = (siteTime[log.site] || 0) + log.timeSpent;
//     });

//     return Object.entries(siteTime).map(([site, time]) => ({
//       site,
//       time: Math.floor(time / 1000), // convert to seconds
//     }));
//   };

//   const data = aggregateData().sort((a, b) => b.time - a.time).slice(0, 5);

// //   return (
// //     <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
// //       <h2 style={{ textAlign: 'center' }}>⏳ FocusFuel Productivity Report</h2>
// //       <p style={{ textAlign: 'center' }}>Top 5 websites by time spent</p>

// //       <ResponsiveContainer width="100%" height={300}>
// //         <BarChart data={data}>
// //           <XAxis dataKey="site" />
// //           <YAxis label={{ value: 'Time (sec)', angle: -90, position: 'insideLeft' }} />
// //           <Tooltip />
// //           <Bar dataKey="time" fill="#8884d8" />
// //         </BarChart>
// //       </ResponsiveContainer>

// //       <ResponsiveContainer width="100%" height={250}>
// //         <PieChart>
// //           <Pie
// //             data={data}
// //             dataKey="time"
// //             nameKey="site"
// //             outerRadius={80}
// //             fill="#82ca9d"
// //             label
// //           >
// //             {data.map((entry, index) => (
// //               <Cell key={index} fill={COLORS[index % COLORS.length]} />
// //             ))}
// //           </Pie>
// //           <Tooltip />
// //           <Legend />
// //         </PieChart>
// //       </ResponsiveContainer>
// //     </div>
// //   );
// // };


// return (
//   <div style={{ 
//     padding: '2rem', 
//     fontFamily: 'Arial', 
//     display: 'flex', 
//     flexDirection: 'column', 
//     alignItems: 'center' 
//   }}>
//     <h2>⏳ FocusFuel Productivity Report</h2>
//     <p>Top 5 websites by time spent</p>

//     <div style={{ width: '100%', maxWidth: '800px' }}>
//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart data={data}>
//           <XAxis dataKey="site" />
//           <YAxis label={{ value: 'Time (sec)', angle: -90, position: 'insideLeft' }} />
//           <Tooltip />
//           <Bar dataKey="time" fill="#8884d8" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>

//     <div style={{ width: '100%', maxWidth: '500px', marginTop: '2rem' }}>
//       <ResponsiveContainer width="100%" height={250}>
//         <PieChart>
//           <Pie
//             data={data}
//             dataKey="time"
//             nameKey="site"
//             outerRadius={80}
//             fill="#82ca9d"
//             label
//           >
//             {data.map((entry, index) => (
//               <Cell key={index} fill={COLORS[index % COLORS.length]} />
//             ))}
//           </Pie>
//           <Tooltip />
//           <Legend />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   </div>
// );
// };

// export default ProductivityDashboard;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const ProductivityDashboard = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/logs')
      .then((res) => setLogs(res.data))
      .catch((err) => console.error('Error fetching logs:', err));
  }, []);

  const aggregateData = () => {
    const siteTime = {};
    logs.forEach(log => {
      siteTime[log.site] = (siteTime[log.site] || 0) + log.timeSpent;
    });

    return Object.entries(siteTime).map(([site, time]) => ({
      site,
      time: Math.floor(time / 1000), // convert to seconds
    }));
  };

  const data = aggregateData().sort((a, b) => b.time - a.time).slice(0, 5);

//   return (
//     <div style={{ 
//       padding: '2rem', 
//       fontFamily: 'Arial',
//     }}>
//       <h2 style={{ textAlign: 'center' }}>⏳ FocusFuel Productivity Report</h2>
//       <p style={{ textAlign: 'center' }}>Top 5 websites by time spent</p>

//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'center', 
//         alignItems: 'center',
//         gap: '40px',
//         marginTop: '2rem',
//         flexWrap: 'wrap'   // so on small screens it stacks
//       }}>
//         <div style={{ width: '400px', minWidth: '300px' }}>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={data}>
//               <XAxis dataKey="site" />
//               <YAxis label={{ value: 'Time (sec)', angle: -90, position: 'insideLeft' }} />
//               <Tooltip />
//               <Bar dataKey="time" fill="#8884d8" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         <div style={{ width: '300px', minWidth: '250px' }}>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={data}
//                 dataKey="time"
//                 nameKey="site"
//                 outerRadius={100}
//                 label
//               >
//                 {data.map((entry, index) => (
//                   <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// };

// return (
//   <div style={{ 
//     padding: '2rem', 
//     fontFamily: 'Arial',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center'
//   }}>
//     <h2 style={{ textAlign: 'center' }}>⏳ FocusFuel Productivity Report</h2>
//     <p style={{ textAlign: 'center' }}>Top 5 websites by time spent</p>

//     <div style={{ 
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       gap: '50px',               // bigger gap between charts
//       flexWrap: 'wrap',         // wrap on small screens
//       maxWidth: '1000px',       // container width
//       width: '100%'
//     }}>
//       <div style={{ width: '450px', minWidth: '350px' }}>
//         <ResponsiveContainer width="100%" height={350}>
//           <BarChart data={data}>
//             <XAxis dataKey="site" />
//             <YAxis label={{ value: 'Time (sec)', angle: -90, position: 'insideLeft' }} />
//             <Tooltip />
//             <Bar dataKey="time" fill="#8884d8" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       <div style={{ width: '450px', minWidth: '350px', padding: '10px' }}>
//         <ResponsiveContainer width="100%" height={350}>
//           <PieChart>
//             <Pie
//               data={data}
//               dataKey="time"
//               nameKey="site"
//               outerRadius={120}  // bigger pie
//               label={false}     // disable direct labels to avoid overlap
//             >
//               {data.map((entry, index) => (
//                 <Cell key={index} fill={COLORS[index % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//             <Legend verticalAlign="bottom" height={36} />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   </div>
// );
// }


return (
  <div style={{ 
    padding: '2rem', 
    fontFamily: 'Arial',
  }}>
    {/* Headings centered at top */}
    <h2 style={{ textAlign: 'center', marginBottom: '10rem', marginLeft:'15rem',fontsize:'3rem'}}>
       FocusFuel Productivity Report
    </h2>
    <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
      Top 5 websites by time spent
    </p>

    {/* Charts container shifted to the right */}
    <div style={{ 
      display: 'flex',
      justifyContent: 'flex-start',
      marginLeft: '300px',   // adjust (e.g., 200–300) to shift more
      gap: '50px',
      flexWrap: 'wrap',
      maxWidth: '1000px',
      width: '100%'
    }}>
      {/* Bar chart */}
      <div style={{ width: '450px', minWidth: '350px' }}>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis dataKey="site" />
            <YAxis label={{ value: 'Time (sec)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="time" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie chart */}
      <div style={{ width: '450px', minWidth: '350px' }}>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              dataKey="time"
              nameKey="site"
              outerRadius={120} // increase if you want bigger
              label={false}    // disable labels to avoid overlap
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

}
export default ProductivityDashboard;
