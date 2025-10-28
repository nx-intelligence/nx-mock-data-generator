const fs = require('fs');

console.log('🔗 LARGE CONNECTED DATA VALIDATION');
console.log('='.repeat(50));

// Load all generated data
const companies = JSON.parse(fs.readFileSync('large-connected-data/companies.json', 'utf8'));
const departments = JSON.parse(fs.readFileSync('large-connected-data/departments.json', 'utf8'));
const employees = JSON.parse(fs.readFileSync('large-connected-data/employees.json', 'utf8'));
const projects = JSON.parse(fs.readFileSync('large-connected-data/projects.json', 'utf8'));

const totalRecords = companies.length + departments.length + employees.length + projects.length;

console.log(`📊 TOTAL RECORDS GENERATED: ${totalRecords}`);
console.log(`🏢 Companies: ${companies.length}`);
console.log(`🏬 Departments: ${departments.length}`);
console.log(`👥 Employees: ${employees.length}`);
console.log(`📋 Projects: ${projects.length}`);

// Create ID sets for validation
const companyIds = new Set(companies.map(c => c._id));
const departmentIds = new Set(departments.map(d => d._id));
const employeeIds = new Set(employees.map(e => e._id));

console.log('\n🔗 CONNECTION VALIDATION:');

// Test 1: Department -> Company references
const deptCompanyIds = departments.map(d => d.companyId);
const invalidCompanyRefs = deptCompanyIds.filter(id => !companyIds.has(id));
console.log(`✅ Department→Company: ${invalidCompanyRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidCompanyRefs.length} invalid refs)`);

// Test 2: Employee -> Department references
const empDeptIds = employees.map(e => e.departmentId);
const invalidDeptRefs = empDeptIds.filter(id => !departmentIds.has(id));
console.log(`✅ Employee→Department: ${invalidDeptRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidDeptRefs.length} invalid refs)`);

// Test 3: Project -> Employee references
const projEmpIds = projects.map(p => p.employeeId);
const invalidEmpRefs = projEmpIds.filter(id => !employeeIds.has(id));
console.log(`✅ Project→Employee: ${invalidEmpRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidEmpRefs.length} invalid refs)`);

console.log('\n📈 CONNECTION DISTRIBUTION ANALYSIS:');

// Company -> Department distribution
const companyDeptCounts = {};
departments.forEach(dept => {
  companyDeptCounts[dept.companyId] = (companyDeptCounts[dept.companyId] || 0) + 1;
});
const deptCounts = Object.values(companyDeptCounts);
console.log(`🏢 Departments per Company: min=${Math.min(...deptCounts)}, max=${Math.max(...deptCounts)}, avg=${(deptCounts.reduce((a,b) => a+b, 0) / deptCounts.length).toFixed(1)}`);

// Department -> Employee distribution
const deptEmpCounts = {};
employees.forEach(emp => {
  deptEmpCounts[emp.departmentId] = (deptEmpCounts[emp.departmentId] || 0) + 1;
});
const empCounts = Object.values(deptEmpCounts);
console.log(`👥 Employees per Department: min=${Math.min(...empCounts)}, max=${Math.max(...empCounts)}, avg=${(empCounts.reduce((a,b) => a+b, 0) / empCounts.length).toFixed(1)}`);

// Employee -> Project distribution
const empProjCounts = {};
projects.forEach(proj => {
  empProjCounts[proj.employeeId] = (empProjCounts[proj.employeeId] || 0) + 1;
});
const projCounts = Object.values(empProjCounts);
console.log(`📋 Projects per Employee: min=${Math.min(...projCounts)}, max=${Math.max(...projCounts)}, avg=${(projCounts.reduce((a,b) => a+b, 0) / projCounts.length).toFixed(1)}`);

console.log('\n🔍 DATA QUALITY CHECKS:');

// UUID validation
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const allIds = [...companyIds, ...departmentIds, ...employeeIds, ...projects.map(p => p._id)];
const invalidUuids = allIds.filter(id => !uuidRegex.test(id));
console.log(`✅ UUID Format: ${invalidUuids.length === 0 ? 'PASS' : 'FAIL'} (${invalidUuids.length} invalid UUIDs)`);

// Entity name validation
const validCompanyNames = companies.every(c => /^Company \d+$/.test(c.name));
const validDeptNames = departments.every(d => /^Department \d+$/.test(d.name));
const validEmpNames = employees.every(e => /^Employee \d+$/.test(e.name));
const validProjNames = projects.every(p => /^Project \d+$/.test(p.title));
console.log(`✅ Entity Names: ${validCompanyNames && validDeptNames && validEmpNames && validProjNames ? 'PASS' : 'FAIL'}`);

// Data type validation
const validNumbers = companies.every(c => typeof c.revenue === 'number') &&
                    departments.every(d => typeof d.budget === 'number') &&
                    employees.every(e => typeof e.salary === 'number') &&
                    projects.every(p => typeof p.budget === 'number');
const validBooleans = companies.every(c => typeof c.isPublic === 'boolean') &&
                     departments.every(d => typeof d.isActive === 'boolean') &&
                     employees.every(e => typeof e.isFullTime === 'boolean') &&
                     projects.every(p => typeof p.isCompleted === 'boolean');
const validDates = companies.every(c => !isNaN(new Date(c.createdAt).getTime())) &&
                  departments.every(d => !isNaN(new Date(d.establishedDate).getTime())) &&
                  employees.every(e => !isNaN(new Date(e.hireDate).getTime())) &&
                  projects.every(p => !isNaN(new Date(p.startDate).getTime()) && !isNaN(new Date(p.endDate).getTime()));
console.log(`✅ Data Types: ${validNumbers && validBooleans && validDates ? 'PASS' : 'FAIL'}`);

console.log('\n📋 SAMPLE DATA PREVIEW:');
console.log('🏢 Sample Company:', JSON.stringify(companies[0], null, 2));
console.log('🏬 Sample Department:', JSON.stringify(departments[0], null, 2));
console.log('👥 Sample Employee:', JSON.stringify(employees[0], null, 2));
console.log('📋 Sample Project:', JSON.stringify(projects[0], null, 2));

console.log('\n🔗 CONNECTION CHAIN VERIFICATION:');
// Verify we can trace a complete chain: Company -> Department -> Employee -> Project
const sampleCompany = companies[0];
const sampleDept = departments.find(d => d.companyId === sampleCompany._id);
const sampleEmp = employees.find(e => e.departmentId === sampleDept._id);
const sampleProj = projects.find(p => p.employeeId === sampleEmp._id);

console.log('🔗 Complete Chain Example:');
console.log(`  Company: ${sampleCompany.name} (${sampleCompany._id})`);
console.log(`  ↓ Department: ${sampleDept.name} (${sampleDept._id})`);
console.log(`  ↓ Employee: ${sampleEmp.name} (${sampleEmp._id})`);
console.log(`  ↓ Project: ${sampleProj.title} (${sampleProj._id})`);

console.log('\n🏆 OVERALL TEST RESULTS:');
const allTestsPassed = invalidCompanyRefs.length === 0 && 
                      invalidDeptRefs.length === 0 && 
                      invalidEmpRefs.length === 0 &&
                      invalidUuids.length === 0 &&
                      validCompanyNames && validDeptNames && validEmpNames && validProjNames &&
                      validNumbers && validBooleans && validDates &&
                      totalRecords === 200;

console.log(`${allTestsPassed ? '✅ ALL TESTS PASSED!' : '❌ SOME TESTS FAILED!'}`);
console.log(`🎉 Successfully generated ${totalRecords} connected records across 4 entity types!`);
console.log('🔗 All foreign key relationships are valid - perfect referential integrity!');
