import React from 'react';
import { Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';


const resultData = [
  { "id": 1, "name": "Student 1", "math": 78 },
  { "id": 2, "name": "Student 2", "math": 85 },
  { "id": 3, "name": "Student 3", "math": 92 },
  { "id": 4, "name": "Student 4", "math": 66 },
  { "id": 5, "name": "Student 5", "math": 74 },
  { "id": 6, "name": "Student 6", "math": 88 },
  { "id": 7, "name": "Student 7", "math": 59 },
  { "id": 8, "name": "Student 8", "math": 95 },
  { "id": 9, "name": "Student 9", "math": 81 },
  { "id": 10, "name": "Student 10", "math": 70 }
]

const ResultChart = () => {
    return (
        <div>
            <LineChart width={800} height={400} data={resultData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
                <Tooltip></Tooltip>  {/* মাউস হবার করলে যার যার রিজাল্ট দেখায় */}
            <Line dataKey={'math'} stroke="red"></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;

/**
 * data={resultData} ছাত্রদের রিজাল্ট এখানে ফেচ করে বা ভেরিয়েবল আকারে দেয়া হয়েছে। 
 * dataKey={'math'} লাইন এর মধ্যে যে ডাটা কী থাকবে তার অর্থ হল, কোন সাব্জেক্টের রিজাল্ট বা কী কী দেখাতে চাচ্ছেন । 
 * stroke="red" লাইন আকারে যে চার্ট দেখাবে তার কালার কেমন চাই । 
 * </XAxis> মানে ডান-বামে কোন তথ্য দিতে চাইলে। এখানে dataKey='name' এর মানে হলো কোন ধরনের তথ্য আমি ডান-বাম বরাবর লাইনে রাখতে চাই। 
 * </YAxis> মানে উপর নিচে কোন তথ্য চাই  । 
 * */ 