import csv
from openpyxl import Workbook

# 员工数据
data = [
    ['序号', '部门', '姓名', '性别', '年龄', '入职日期', '职位', '联系方式'],
    [1, '技术部', '张三', '男', 28, '2020-03-15', '软件工程师', '13800138001'],
    [2, '人事部', '李四', '女', 32, '2019-07-20', '招聘专员', '13800138002'],
    [3, '财务部', '王五', '男', 35, '2018-11-08', '财务主管', '13800138003'],
    [4, '市场部', '赵六', '女', 26, '2021-05-12', '市场专员', '13800138004'],
    [5, '技术部', '钱七', '男', 30, '2020-09-01', '前端工程师', '13800138005']
]

# 创建工作簿
wb = Workbook()
ws = wb.active
ws.title = '员工信息表'

# 写入数据
for row in data:
    ws.append(row)

# 调整列宽
ws.column_dimensions['A'].width = 8
ws.column_dimensions['B'].width = 12
ws.column_dimensions['C'].width = 10
ws.column_dimensions['D'].width = 8
ws.column_dimensions['E'].width = 8
ws.column_dimensions['F'].width = 14
ws.column_dimensions['G'].width = 16
ws.column_dimensions['H'].width = 16

# 保存
wb.save('员工信息表.xlsx')
print('Excel文件已创建: 员工信息表.xlsx')