import { createTestScData } from '@/utils/testSc'

describe('createTestScData', () => {
  it('creates serializable super chat test data', () => {
    const testScData = createTestScData()

    expect(testScData.data).toEqual(expect.objectContaining({
      id: expect.any(Number),
      price: 30,
      message: expect.stringContaining('测试'),
      time: 20,
      delay: 0,
    }))
    expect(() => JSON.stringify(testScData)).not.toThrow()
  })
})
